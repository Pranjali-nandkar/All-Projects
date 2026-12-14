# Trader Performance vs. Market Sentiment

[![Repository](https://img.shields.io/badge/GitHub-Public%20Repository-blue)](https://github.com/Pranjali-nandkar/Trader-Performance-vs-Market-Sentiment)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![Streamlit](https://img.shields.io/badge/Dashboard-Streamlit-FF4B4B?logo=streamlit&logoColor=white)](https://streamlit.io/)
[![scikit-learn](https://img.shields.io/badge/ML-scikit--learn-F7931E?logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)

## Overview

End-to-end quantitative analysis and machine learning project investigating how crypto market sentiment (Fear & Greed Index) relates to trader performance, behavior, and risk-taking on Hyperliquid, paired with an interactive Streamlit dashboard.

> **Original Repository:** [`Pranjali-nandkar/Trader-Performance-vs-Market-Sentiment`](https://github.com/Pranjali-nandkar/Trader-Performance-vs-Market-Sentiment)

---

## Problem Statement

Market sentiment regimes (Fear vs. Greed) can significantly affect trader leverage, trade frequency, directional bias, and profitability. This project aligns daily sentiment records with granular trade executions to quantify behavioral shifts across trader segments and predict next-day account profitability.

---

## Features

- **Data Alignment & Quality Auditing:** Standardizes timestamps across 2,644 sentiment records and 211,224 trade rows (`fear_greed_index (1).csv` and `historical_data (2).csv`) to build 2,340 account-day observations across 479 overlapping dates.
- **Sentiment Regime Comparison:** Computes daily PnL, win rate, drawdown proxy, average trade size, trades/day, long/short ratio, and effective leverage proxy across Fear vs. Greed days with permutation significance tests.
- **Trader Segmentation & Clustering:** Segments accounts by frequency, leverage, and consistency (`account_segments.csv`, `segment_sentiment_performance.csv`), plus K-style behavioral archetype clustering (`trader_archetypes_clusters.csv`).
- **Next-Day Profitability Prediction:** Trains and evaluates a classifier predicting next-day profitability (`output/bonus_model_report.txt` — 61.15% test accuracy on 453 test rows, 0.73 F1 on Profitable class).
- **Interactive Streamlit Dashboard (`app.py`):** Displays tables, charts, written findings, and model metrics from `output/`.

---

## Charts & Visual Outputs

| Metric | Preview |
|---|---|
| PnL Distribution by Sentiment | ![PnL Distribution](output/charts/pnl_distribution_by_sentiment.png) |
| Trade Frequency by Sentiment | ![Trade Frequency](output/charts/trade_frequency_by_sentiment.png) |
| Effective Leverage by Sentiment | ![Effective Leverage](output/charts/effective_leverage_by_sentiment.png) |
| Long/Short Ratio by Sentiment | ![Long Short Ratio](output/charts/long_short_ratio_by_sentiment.png) |
| Trade Size by Sentiment | ![Trade Size](output/charts/trade_size_by_sentiment.png) |
| Segment Scatter (Frequency vs. PnL) | ![Segment Scatter](output/charts/segment_scatter_frequency_vs_pnl.png) |

---

## Technologies Used

- **Language & Environment:** Python 3.10+, Jupyter Notebook (`assignment.ipynb`)
- **Data Analysis & Visualization:** Pandas, NumPy, Matplotlib, Seaborn
- **Machine Learning:** scikit-learn
- **Dashboard:** Streamlit (`app.py`)

---

## Implementation Details

- `assignment.ipynb` — Main notebook executing data cleaning, daily alignment, statistical comparisons, segmentation, clustering, predictive modeling, and chart/table exports.
- `app.py` — Streamlit dashboard reading precomputed CSVs, PNG charts, and markdown/text reports from `output/`.
- `output/assignment_report.md` & `output/bonus_model_report.txt` — Written findings, strategy recommendations, and classification report.
- `output/tables/` & `output/charts/` — Exported analytical tables and visualizations.

---

## Setup Instructions

1. **Install Python dependencies (Python 3.10+):**
   ```bash
   pip install pandas numpy matplotlib seaborn scikit-learn streamlit
   ```

2. **Re-run the notebook analysis (optional — precomputed outputs are included in `output/`):**
   Open `assignment.ipynb` in Jupyter or VS Code and run all cells.

3. **Launch the Streamlit dashboard:**
   ```bash
   streamlit run app.py
   ```
   Open `http://localhost:8501` in your browser.
