// Run Internshala Internships Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/internshala-internships-scraper').call({
        "listingType": "internship",
        "keywords": [
            "python"
        ],
        "maxResults": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const listing of items) {
        console.log(listing.title.slice(0, 50), '|', listing.company, '|', listing.location, '|', listing.salaryText || 'unpaid or not shown');
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
