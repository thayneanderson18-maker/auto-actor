"""Run Google Autocomplete Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/google-autocomplete-scraper").call(
    run_input={
        "keywords": [
            "running shoes"
        ],
        "maxResults": 20
    }
)

for row in client.dataset(run.default_dataset_id).iterate_items():
    print(row["position"], "|", row["suggestion"], "|", row.get("relevance"))
