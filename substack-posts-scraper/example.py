"""Run Substack Posts Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/substack-posts-scraper").call(
    run_input={
        "urls": [
            "https://www.astralcodexten.com"
        ],
        "maxItems": 10,
        "includeContent": False
    }
)

for post in client.dataset(run.default_dataset_id).iterate_items():
    print(post["publishedAt"][:10], "|", post["title"], "|", post.get("reactionCount"), "likes |", post["url"])
