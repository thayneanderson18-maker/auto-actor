"""Run Internshala Internships Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/internshala-internships-scraper").call(
    run_input={
        "listingType": "internship",
        "keywords": [
            "python"
        ],
        "maxResults": 20
    }
)

for listing in client.dataset(run.default_dataset_id).iterate_items():
    print(listing["title"][:50], "|", listing["company"], "|", listing.get("location"), "|", listing.get("salaryText") or "unpaid or not shown")
