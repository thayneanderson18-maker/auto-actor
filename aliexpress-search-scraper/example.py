"""Run AliExpress Search Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/aliexpress-search-scraper").call(
    run_input={
        "searchQueries": [
            "phone case"
        ],
        "maxResults": 20
    }
)

for product in client.dataset(run.default_dataset_id).iterate_items():
    print(product["position"], "|", product["title"][:55], "|", product.get("priceFormatted"), "|", product.get("soldText") or "no sales shown")
