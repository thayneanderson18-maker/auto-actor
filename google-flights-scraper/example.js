// Run Google Flights Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/google-flights-scraper').call({
        "origin": "JFK",
        "destination": "LAX",
        "departureDate": "+30",
        "maxResults": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const flight of items) {
        console.log(flight.rank, '|', flight.airline, '|', flight.departAt, '->', flight.arriveAt, '|', flight.stops, 'stops |', flight.price, flight.currency);
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
