// Run Redfin Homes Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/redfin-homes-scraper').call({
        "searchUrls": [
            {
                "url": "https://www.redfin.com/city/16163/WA/Seattle"
            }
        ],
        "maxItems": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const home of items) {
        console.log(home.fullAddress, '|', home.priceUsd, '|', home.beds, 'bd', home.baths, 'ba |', home.squareFeet, 'sq ft');
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
