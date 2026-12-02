"""Run Dice Jobs Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/dice-jobs-scraper").call(
    run_input={
        "searchQueries": [
            "python developer"
        ],
        "location": "Austin, TX",
        "maxResults": 20
    }
)

for job in client.dataset(run.default_dataset_id).iterate_items():
    print(job["title"][:50], "|", job["companyName"], "|", job.get("workSetting"), "|", job.get("employmentType"), "|", job.get("salary") or "no salary listed")
