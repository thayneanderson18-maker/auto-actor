// Run Bing Search Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/bing-search-scraper').call({
        "queries": "apify\nweb scraping tools",
        "maxResultsPerQuery": 10
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const result of items) {
        console.log(result.searchQuery.term, '|', result.position, '|', result.title.slice(0, 60), '|', result.url);
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
