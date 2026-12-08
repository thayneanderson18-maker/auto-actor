"""Run Google Maps Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/google-maps-scraper").call(
    run_input={
        "searchStringsArray": [
            "coffee shop"
        ],
        "locationQuery": "Austin, Texas, USA",
        "maxCrawledPlacesPerSearch": 20
    }
)

for place in client.dataset(run.default_dataset_id).iterate_items():
    print(place["rank"], "|", place["title"], "|", place.get("totalScore"), f'({place.get("reviewsCount")})', "|", place.get("website") or "no website")
