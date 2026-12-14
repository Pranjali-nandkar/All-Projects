"""
Financial Intelligence Extractor using Google Gemini API (google-genai).

Reads news articles from Articles.txt and the prompt template from
Extraction_prompt.txt, calls Gemini to extract structured JSON market insights,
validates the output schema, saves Article_outputs.json, and builds
Summary_table.csv.

Usage:
    # Run live extraction on Article 1 first (test mode):
    python extract_financial_intelligence.py --test-first

    # Run live extraction on all 3 articles:
    python extract_financial_intelligence.py

    # Validate prompt & JSON schema and regenerate Summary_table.csv offline:
    python extract_financial_intelligence.py --aggregate-only
"""

from __future__ import annotations

import argparse
import csv
import json
import os
import re
from pathlib import Path
from typing import Any

try:
    from dotenv import load_dotenv
except ImportError:
    load_dotenv = None


BASE_DIR = Path(__file__).resolve().parent.parent
PROMPT_PATH = BASE_DIR / "Extraction_prompt.txt"
ARTICLES_PATH = BASE_DIR / "Articles.txt"
OUTPUT_JSON_PATH = BASE_DIR / "Article_outputs.json"
SUMMARY_CSV_PATH = BASE_DIR / "Summary_table.csv"

REQUIRED_KEYS = {
    "headline",
    "key_entities",
    "sentiment",
    "market_impact",
    "action_items",
    "confidence_score",
    "confidence_rationale",
}


def load_prompt(prompt_path: Path = PROMPT_PATH) -> str:
    """Load the extraction prompt and verify it meets the <500-word requirement."""
    prompt_text = prompt_path.read_text(encoding="utf-8").strip()
    word_count = len(prompt_text.split())
    if word_count >= 500:
        raise ValueError(f"Prompt exceeds 500 words ({word_count} words).")
    print(f"[OK] Loaded Extraction_prompt.txt ({word_count} words, limit < 500).")
    return prompt_text


def parse_articles(articles_path: Path = ARTICLES_PATH) -> list[dict[str, str]]:
    """Split Articles.txt into structured article blocks."""
    raw = articles_path.read_text(encoding="utf-8").strip()
    parts = re.split(r"===\s*ARTICLE\s+\d+\s*===", raw)
    articles: list[dict[str, str]] = []
    for idx, block in enumerate(p.strip() for p in parts if p.strip()):
        headline_match = re.search(r"^Headline:\s*(.+)$", block, flags=re.MULTILINE)
        headline = headline_match.group(1).strip() if headline_match else f"Article {idx + 1}"
        articles.append({"article_id": idx + 1, "headline": headline, "text": block})
    if not articles:
        raise ValueError("No articles found in Articles.txt.")
    print(f"[OK] Parsed {len(articles)} articles from Articles.txt.")
    return articles


def clean_json_response(raw_text: str) -> dict[str, Any]:
    """Strip accidental markdown code fences and parse JSON."""
    cleaned = raw_text.strip()
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    return json.loads(cleaned)


def validate_extraction(record: dict[str, Any]) -> None:
    """Ensure every extracted output contains all required fields and valid types."""
    missing = REQUIRED_KEYS - set(record.keys())
    if missing:
        raise ValueError(f"Missing required keys in extraction output: {sorted(missing)}")

    score = record.get("confidence_score")
    if not isinstance(score, int) or not (1 <= score <= 5):
        raise ValueError(f"confidence_score must be an integer 1-5, got: {score!r}")

    items = record.get("action_items")
    if not isinstance(items, list) or not (1 <= len(items) <= 3):
        raise ValueError("action_items must contain 1 to 3 items.")

    for impact in record.get("market_impact", []):
        if impact.get("direction") not in {"+", "-", "+/-"}:
            raise ValueError(
                f"market_impact direction must be '+', '-', or '+/-', got: {impact.get('direction')!r}"
            )


def call_gemini(prompt_template: str, article_text: str, model_name: str) -> dict[str, Any]:
    """Send one article to Google Gemini and return validated JSON output."""
    from google import genai
    from google.genai import types

    api_key = (os.getenv("GOOGLE_API_KEY") or os.getenv("GEMINI_API_KEY") or "").strip()
    if not api_key:
        raise EnvironmentError(
            "Set GOOGLE_API_KEY or GEMINI_API_KEY before running live extraction."
        )

    client = genai.Client(api_key=api_key)
    full_prompt = prompt_template.replace("{ARTICLE_TEXT}", article_text)

    response = client.models.generate_content(
        model=model_name,
        contents=full_prompt,
        config=types.GenerateContentConfig(
            temperature=0.1,
            response_mime_type="application/json",
        ),
    )
    parsed = clean_json_response(response.text)
    validate_extraction(parsed)
    return parsed


def generate_summary_csv(
    outputs: list[dict[str, Any]], csv_path: Path = SUMMARY_CSV_PATH
) -> None:
    """Aggregate extracted JSON records into Summary_table.csv."""
    fieldnames = [
        "Article headline",
        "Key entities",
        "Sentiment",
        "Sector impact",
        "Confidence",
    ]
    with csv_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        for item in outputs:
            entities_obj = item.get("key_entities", {})
            all_entities = (
                entities_obj.get("companies", [])
                + entities_obj.get("people", [])
                + entities_obj.get("regulators", [])
            )
            sentiment_obj = item.get("sentiment", {})
            sentiment_str = (
                f"{sentiment_obj.get('label', '')} - "
                f"{sentiment_obj.get('justification', '')}"
            ).strip(" -")

            impacts = [
                f"{imp.get('target', '')} ({imp.get('direction', '')})"
                for imp in item.get("market_impact", [])
            ]

            writer.writerow(
                {
                    "Article headline": item.get("headline", ""),
                    "Key entities": ", ".join(all_entities),
                    "Sentiment": sentiment_str,
                    "Sector impact": "; ".join(impacts),
                    "Confidence": f"{item.get('confidence_score', '')}/5",
                }
            )
    print(f"[OK] Wrote aggregated summary table to {csv_path.name}.")


def main() -> None:
    if load_dotenv is not None:
        load_dotenv(BASE_DIR.parent / ".env")
        load_dotenv(BASE_DIR / ".env")

    parser = argparse.ArgumentParser(description="Financial Intelligence Extractor")
    parser.add_argument(
        "--model",
        default="gemini-2.5-flash",
        help="Gemini model name (default: gemini-2.5-flash)",
    )
    parser.add_argument(
        "--test-first",
        action="store_true",
        help="Test prompt on Article 1 only before running all articles.",
    )
    parser.add_argument(
        "--aggregate-only",
        action="store_true",
        help="Validate existing Article_outputs.json and regenerate Summary_table.csv.",
    )
    args = parser.parse_args()

    prompt_template = load_prompt()
    articles = parse_articles()

    if args.aggregate_only:
        outputs = json.loads(OUTPUT_JSON_PATH.read_text(encoding="utf-8"))
        for record in outputs:
            validate_extraction(record)
        generate_summary_csv(outputs)
        print(f"[OK] Validated {len(outputs)} records in {OUTPUT_JSON_PATH.name}.")
        return

    target_articles = articles[:1] if args.test_first else articles
    results: list[dict[str, Any]] = []

    for article in target_articles:
        print(f"Processing Article {article['article_id']}: {article['headline']}...")
        extracted = call_gemini(prompt_template, article["text"], args.model)
        extracted["article_id"] = article["article_id"]
        results.append(extracted)

    if args.test_first:
        print(json.dumps(results[0], indent=2, ensure_ascii=False))
        return

    OUTPUT_JSON_PATH.write_text(
        json.dumps(results, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"[OK] Saved {len(results)} extracted outputs to {OUTPUT_JSON_PATH.name}.")
    generate_summary_csv(results)


if __name__ == "__main__":
    main()
