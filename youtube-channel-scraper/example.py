"""Run YouTube Channel Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/youtube-channel-scraper").call(
    run_input={
        "startUrls": [
            {
                "url": "https://www.youtube.com/@NASA"
            }
        ],
        "maxResults": 20
    }
)

for video in client.dataset(run.default_dataset_id).iterate_items():
    print(video["dateApprox"], "|", video["title"][:60], "|", video.get("viewCount"), "views |", video.get("duration"))
