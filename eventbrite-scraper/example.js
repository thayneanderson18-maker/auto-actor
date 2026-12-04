// Run Eventbrite Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/eventbrite-scraper').call({
        "locations": [
            "New York, NY"
        ],
        "maxResults": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const event of items) {
        console.log(event.start_datetime.slice(0, 10), '|', event.name.slice(0, 55), '|', event.city, '|', event.min_price, '-', event.max_price, event.currency ?? '');
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
