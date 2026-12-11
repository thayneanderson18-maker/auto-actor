"""Run Yahoo Finance Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/yahoo-finance-scraper").call(
    run_input={
        "tickers": [
            "AAPL",
            "MSFT",
            "SPY",
            "BTC-USD"
        ]
    }
)

for quote in client.dataset(run.default_dataset_id).iterate_items():
    print(quote["symbol"], "|", quote.get("regularMarketPrice"), quote.get("currency"), "|", round((quote.get("regularMarketChangePercent") or 0) * 100, 2), "% |", quote.get("marketCap"))
