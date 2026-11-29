"""Run Luma Events Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/luma-events-scraper").call(
    run_input={
        "cities": [
            "nyc"
        ],
        "maxResults": 20
    }
)

for event in client.dataset(run.default_dataset_id).iterate_items():
    print(event["startAt"][:10], "|", event["name"][:60], "|", event.get("city"), "|", event.get("guestCount"), "guests")
