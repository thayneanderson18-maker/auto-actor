// Run YouTube Channel Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/youtube-channel-scraper').call({
        "startUrls": [
            {
                "url": "https://www.youtube.com/@NASA"
            }
        ],
        "maxResults": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const video of items) {
        console.log(video.dateApprox, '|', video.title.slice(0, 60), '|', video.viewCount, 'views |', video.duration);
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
