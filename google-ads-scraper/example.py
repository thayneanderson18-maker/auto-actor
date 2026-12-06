"""Run Google Ads Transparency Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/google-ads-scraper").call(
    run_input={
        "domains": [
            "nike.com"
        ],
        "region": "US",
        "resultsLimit": 20
    }
)

for ad in client.dataset(run.default_dataset_id).iterate_items():
    print(ad["advertiserName"], "|", ad["format"], "|", ad.get("firstShown"), "->", ad.get("lastShown"), "|", ad.get("numServedDays"), "days")
