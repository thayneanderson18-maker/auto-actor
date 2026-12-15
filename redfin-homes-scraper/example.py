"""Run Redfin Homes Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/redfin-homes-scraper").call(
    run_input={
        "searchUrls": [
            {
                "url": "https://www.redfin.com/city/16163/WA/Seattle"
            }
        ],
        "maxItems": 20
    }
)

for home in client.dataset(run.default_dataset_id).iterate_items():
    print(home.get("fullAddress"), "|", home.get("priceUsd"), "|", home.get("beds"), "bd", home.get("baths"), "ba |", home.get("squareFeet"), "sq ft")
