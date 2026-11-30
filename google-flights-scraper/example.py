"""Run Google Flights Scraper on Apify and print the results.

    pip install "apify-client>=3"
    export APIFY_TOKEN=...   # Apify Console -> Settings -> Integrations
    python example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("daedal_quintuplet/google-flights-scraper").call(
    run_input={
        "origin": "JFK",
        "destination": "LAX",
        "departureDate": "+30",
        "maxResults": 20
    }
)

for flight in client.dataset(run.default_dataset_id).iterate_items():
    print(flight["rank"], "|", flight["airline"], "|", flight["departAt"], "->", flight["arriveAt"], "|", flight["stops"], "stops |", flight["price"], flight["currency"])
