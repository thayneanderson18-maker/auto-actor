"""Run Bing Search Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/bing-search-scraper").call(
    run_input={
        "queries": "apify\nweb scraping tools",
        "maxResultsPerQuery": 10
    }
)

for result in client.dataset(run.default_dataset_id).iterate_items():
    print(result["searchQuery"]["term"], "|", result["position"], "|", result["title"][:60], "|", result["url"])
