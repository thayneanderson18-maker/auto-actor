// Run Dice Jobs Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/dice-jobs-scraper').call({
        "searchQueries": [
            "python developer"
        ],
        "location": "Austin, TX",
        "maxResults": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const job of items) {
        console.log(job.title.slice(0, 50), '|', job.companyName, '|', job.workSetting, '|', job.employmentType, '|', job.salary || 'no salary listed');
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
