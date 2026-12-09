"""Run Telegram Channel Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/telegram-channel-scraper").call(
    run_input={
        "channels": [
            "telegram"
        ],
        "maxMessagesPerChannel": 20
    }
)

for message in client.dataset(run.default_dataset_id).iterate_items():
    print(message["posted_at"][:10], "|", message.get("view_count"), "views |", (message.get("message_text") or "").replace("\n", " ")[:70])
