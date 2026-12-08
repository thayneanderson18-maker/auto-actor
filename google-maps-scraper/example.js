// Run Google Maps Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/google-maps-scraper').call({
        "searchStringsArray": [
            "coffee shop"
        ],
        "locationQuery": "Austin, Texas, USA",
        "maxCrawledPlacesPerSearch": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const place of items) {
        console.log(place.rank, '|', place.title, '|', place.totalScore, `(${place.reviewsCount})`, '|', place.website || 'no website');
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
