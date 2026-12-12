// Run Foundit Jobs Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/foundit-jobs-scraper').call({
        "searchKeywords": [
            "data analyst"
        ],
        "location": "Bangalore",
        "maxJobs": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const job of items) {
        console.log(job.title.slice(0, 50), '|', job.company, '|', job.location, '|', job.experience_min_years, '-', job.experience_max_years, 'yrs');
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
