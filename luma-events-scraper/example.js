// Run Luma Events Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/luma-events-scraper').call({
        "cities": [
            "nyc"
        ],
        "maxResults": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const event of items) {
        console.log(event.startAt.slice(0, 10), '|', event.name.slice(0, 60), '|', event.city, '|', event.guestCount, 'guests');
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
