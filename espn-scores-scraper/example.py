"""Run ESPN Scores Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/espn-scores-scraper").call(
    run_input={
        "leagues": [
            "nba"
        ],
        "dateMode": "yesterday",
        "maxItems": 20
    }
)

for game in client.dataset(run.default_dataset_id).iterate_items():
    print(game["shortName"], "|", game["awayTeam"].get("score"), "-", game["homeTeam"].get("score"), "|", game["status"]["description"])
