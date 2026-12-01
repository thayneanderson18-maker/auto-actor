// Run Jobs.ch Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/jobs-ch-scraper').call({
        "searchQueries": [
            "software engineer"
        ],
        "locations": [
            "Z\u00fcrich"
        ],
        "maxResults": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const job of items) {
        console.log(job.title.slice(0, 50), '|', job.company_name, '|', job.location, job.canton, '|', job.workload_min, '-', job.workload_max, '%');
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
