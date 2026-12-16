// Run Substack Posts Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/substack-posts-scraper').call({
        "urls": [
            "https://www.astralcodexten.com"
        ],
        "maxItems": 10,
        "includeContent": false
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const post of items) {
        console.log(post.publishedAt.slice(0, 10), '|', post.title, '|', post.reactionCount, 'likes |', post.url);
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
