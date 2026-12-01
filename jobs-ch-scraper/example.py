"""Run Jobs.ch Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/jobs-ch-scraper").call(
    run_input={
        "searchQueries": [
            "software engineer"
        ],
        "locations": [
            "Z\u00fcrich"
        ],
        "maxResults": 20
    }
)

for job in client.dataset(run.default_dataset_id).iterate_items():
    print(job["title"][:50], "|", job["company_name"], "|", job.get("location"), job.get("canton"), "|", job.get("workload_min"), "-", job.get("workload_max"), "%")
