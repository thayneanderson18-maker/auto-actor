"""Run HelloWork Jobs Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/hellowork-jobs-scraper").call(
    run_input={
        "searchQueries": [
            "d\u00e9veloppeur"
        ],
        "location": "Paris",
        "maxResults": 20
    }
)

for job in client.dataset(run.default_dataset_id).iterate_items():
    print(job["title"], "|", job.get("company"), "|", job.get("city"), "|", job.get("contractType"), "|", job.get("salary") or "salary not shown")
