"""Run Foundit Jobs Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/foundit-jobs-scraper").call(
    run_input={
        "searchKeywords": [
            "data analyst"
        ],
        "location": "Bangalore",
        "maxJobs": 20
    }
)

for job in client.dataset(run.default_dataset_id).iterate_items():
    print(job["title"][:50], "|", job["company"], "|", job.get("location"), "|", job.get("experience_min_years"), "-", job.get("experience_max_years"), "yrs")
