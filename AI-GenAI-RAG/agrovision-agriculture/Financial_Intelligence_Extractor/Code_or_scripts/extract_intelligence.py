"""
Financial Intelligence Extractor — LLM API Pipeline & Validator
G-Square Solutions Pvt Ltd — AI Intern Assignment

Reads financial news articles from Articles.txt, formats the structured prompt
from Extraction_prompt.txt, queries an LLM (Google Gemini by default, or
validates existing outputs with --validate-only), validates the JSON schema,
and writes Article_outputs.json and Summary_table.csv.
"""

from __future__ import annotations

import argparse
import csv
import json
import os
import re
import time
from pathlib import Path
from typing import Any

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
PROMPT_PATH = BASE_DIR / "Extraction_prompt.txt"
ARTICLES_PATH = BASE_DIR / "Articles.txt"
OUTPUTS_PATH = BASE_DIR / "Article_outputs.json"
SUMMARY_CSV_PATH = BASE_DIR / "Summary_table.csv"

VALID_SENTIMENTS = {"Bullish", "Bearish", "Neutral"}
VALID_DIRECTIONS = {"+", "-", "+/-"}


def load_prompt_template(prompt_path: Path = PROMPT_PATH) -> str:
    """Load the prompt template and enforce the <500-word requirement."""
    text = prompt_path.read_text(encoding="utf-8").strip()
    word_count = len(text.split())
    if word_count >= 500:
        raise ValueError(f"Prompt exceeds 500 words ({word_count} words).")
    return text


def parse_articles(articles_path: Path = ARTICLES_PATH) -> list[dict[str, str]]:
    """Split Articles.txt into structured {id, title, body} records."""
    raw = articles_path.read_text(encoding="utf-8")
    sections = re.split(r"-{40,}\n(ARTICLE \d+:.*?)\n-{40,}", raw, flags=re.DOTALL)
    articles: list[dict[str, str]] = []
    # Pattern yields [header_preamble, meta_1, body_1, meta_2, body_2, ...]
    for idx in range(1, len(sections), 2):
        meta = sections[idx].strip()
        body = sections[idx + 1].strip() if idx + 1 < len(sections) else ""
        first_line = meta.splitlines()[0] if meta else f"Article {(idx + 1) // 2}"
        articles.append(
            {
                "article_id": f"article_{(idx + 1) // 2}",
                "source_header": first_line,
                "text": f"{meta}\n\n{body}",
            }
        )
    return articles


def strip_json_fences(raw_text: str) -> str:
    """Remove optional ```json ... ``` markdown fences returned by LLMs."""
    cleaned = raw_text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)
    return cleaned.strip()


def validate_extraction(record: dict[str, Any]) -> None:
    """Validate one extracted JSON object against the expected schema."""
    required_top = {
        "article_headline",
        "key_entities",
        "sentiment",
        "market_impact",
        "action_items",
        "confidence_score",
    }
    missing = required_top - set(record.keys())
    if missing:
        raise ValueError(f"Missing top-level keys: {sorted(missing)}")

    entities = record["key_entities"]
    for group in ("companies", "people", "regulators"):
        if group not in entities or not isinstance(entities[group], list):
            raise ValueError(f"key_entities.{group} must be a list")

    sentiment = record["sentiment"]
    if sentiment.get("label") not in VALID_SENTIMENTS:
        raise ValueError(f"Invalid sentiment label: {sentiment.get('label')}")
    if not sentiment.get("justification"):
        raise ValueError("sentiment.justification must be non-empty")

    impacts = record["market_impact"]
    if not isinstance(impacts, list) or not impacts:
        raise ValueError("market_impact must be a non-empty list")
    for item in impacts:
        if item.get("direction") not in VALID_DIRECTIONS:
            raise ValueError(f"Invalid market_impact direction: {item.get('direction')}")

    actions = record["action_items"]
    if not isinstance(actions, list) or not (1 <= len(actions) <= 3):
        raise ValueError("action_items must contain 1 to 3 items")

    conf = record["confidence_score"]
    score = conf.get("score")
    if not isinstance(score, int) or not (1 <= score <= 5):
        raise ValueError(f"confidence_score.score must be int 1..5, got {score!r}")


def call_gemini(prompt: str, model: str = "gemini-2.5-flash") -> str:
    """Call Google Gemini API using the google-genai SDK."""
    from google import genai  # Imported lazily so --validate-only has zero API deps

    api_key = (os.getenv("GOOGLE_API_KEY") or os.getenv("GEMINI_API_KEY") or "").strip()
    if not api_key:
        raise EnvironmentError(
            "GOOGLE_API_KEY (or GEMINI_API_KEY) is not set. "
            "Set it in .env or run with --validate-only."
        )
    client = genai.Client(api_key=api_key)
    response = client.models.generate_content(model=model, contents=prompt)
    return response.text or ""


def extract_with_retries(
    template: str,
    article: dict[str, str],
    model: str,
    max_retries: int = 3,
) -> dict[str, Any]:
    """Run extraction for a single article with exponential backoff and validation."""
    filled_prompt = template.replace("{{ARTICLE_TEXT}}", article["text"])
    last_error: Exception | None = None

    for attempt in range(1, max_retries + 1):
        try:
            raw_reply = call_gemini(filled_prompt, model=model)
            parsed = json.loads(strip_json_fences(raw_reply))
            validate_extraction(parsed)
            return {
                "article_id": article["article_id"],
                **parsed,
            }
        except Exception as exc:  # noqa: BLE001
            last_error = exc
            if attempt < max_retries:
                time.sleep(2**attempt)

    raise RuntimeError(
        f"Extraction failed for {article['article_id']} after {max_retries} attempts: {last_error}"
    )


def format_entities_cell(entities: dict[str, list[str]]) -> str:
    """Flatten companies, regulators, and people into a deduplicated comma-separated string."""
    ordered = entities.get("companies", []) + entities.get("regulators", []) + entities.get("people", [])
    seen: set[str] = set()
    unique: list[str] = []
    for name in ordered:
        clean = name.strip()
        if clean and clean not in seen:
            seen.add(clean)
            unique.append(clean)
    return ", ".join(unique)


def format_sector_impact_cell(impacts: list[dict[str, str]]) -> str:
    """Format market_impact items concisely for the summary table."""
    return "; ".join(f"{item['sector_or_stock']} ({item['direction']})" for item in impacts)


def generate_summary_csv(records: list[dict[str, Any]], csv_path: Path = SUMMARY_CSV_PATH) -> None:
    """Aggregate extracted JSON records into Summary_table.csv."""
    fieldnames = [
        "Article Headline",
        "Key Entities",
        "Sentiment",
        "Sector Impact",
        "Confidence",
    ]
    with csv_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        for rec in records:
            writer.writerow(
                {
                    "Article Headline": rec["article_headline"],
                    "Key Entities": format_entities_cell(rec["key_entities"]),
                    "Sentiment": f"{rec['sentiment']['label']} — {rec['sentiment']['justification']}",
                    "Sector Impact": format_sector_impact_cell(rec["market_impact"]),
                    "Confidence": f"{rec['confidence_score']['score']}/5",
                }
            )


def main() -> None:
    load_dotenv()
    parser = argparse.ArgumentParser(description="Financial Intelligence Extractor")
    parser.add_argument(
        "--model",
        default="gemini-2.5-flash",
        help="Gemini model name to use for live extraction.",
    )
    parser.add_argument(
        "--validate-only",
        action="store_true",
        help="Validate existing Article_outputs.json and regenerate Summary_table.csv without API calls.",
    )
    args = parser.parse_args()

    template = load_prompt_template()
    articles = parse_articles()
    print(f"Loaded prompt ({len(template.split())} words) and {len(articles)} articles.")

    if args.validate_only:
        records = json.loads(OUTPUTS_PATH.read_text(encoding="utf-8"))
        for rec in records:
            validate_extraction(rec)
        generate_summary_csv(records)
        print(f"Validated {len(records)} records and wrote {SUMMARY_CSV_PATH.name}.")
        return

    results = [extract_with_retries(template, art, model=args.model) for art in articles]
    OUTPUTS_PATH.write_text(json.dumps(results, indent=2, ensure_ascii=False), encoding="utf-8")
    generate_summary_csv(results)
    print(f"Saved {len(results)} extracted records to {OUTPUTS_PATH.name} and {SUMMARY_CSV_PATH.name}.")


if __name__ == "__main__":
    main()
