// Run Shopify Products Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/shopify-products-scraper').call({
        "domains": [
            "https://deathwishcoffee.com"
        ],
        "maxProducts": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const product of items) {
        console.log(product.title, '|', product.vendor, '|', product.price, product.currency, '|', product.available ? 'in stock' : 'sold out');
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
