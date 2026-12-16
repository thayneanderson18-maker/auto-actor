// Run HelloWork Jobs Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/hellowork-jobs-scraper').call({
        "searchQueries": [
            "d\u00e9veloppeur"
        ],
        "location": "Paris",
        "maxResults": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const job of items) {
        console.log(job.title, '|', job.company, '|', job.city, '|', job.contractType, '|', job.salary || 'salary not shown');
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
