// Run Telegram Channel Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/telegram-channel-scraper').call({
        "channels": [
            "telegram"
        ],
        "maxMessagesPerChannel": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const message of items) {
        console.log(message.posted_at.slice(0, 10), '|', message.view_count, 'views |', (message.message_text || '').replace(/\n/g, ' ').slice(0, 70));
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
