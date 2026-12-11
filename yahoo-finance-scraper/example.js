// Run Yahoo Finance Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/yahoo-finance-scraper').call({
        "tickers": [
            "AAPL",
            "MSFT",
            "SPY",
            "BTC-USD"
        ]
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const quote of items) {
        console.log(quote.symbol, '|', quote.regularMarketPrice, quote.currency, '|', ((quote.regularMarketChangePercent ?? 0) * 100).toFixed(2), '% |', quote.marketCap);
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
