"""Run Eventbrite Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/eventbrite-scraper").call(
    run_input={
        "locations": [
            "New York, NY"
        ],
        "maxResults": 20
    }
)

for event in client.dataset(run.default_dataset_id).iterate_items():
    print(event["start_datetime"][:10], "|", event["name"][:55], "|", event.get("city"), "|", event.get("min_price"), "-", event.get("max_price"), event.get("currency") or "")
