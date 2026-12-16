// Run ESPN Scores Scraper on Apify and print the results.
//
//   npm install apify-client
//   APIFY_TOKEN=... node example.js     (token: Apify Console -> Settings -> Integrations)

const { ApifyClient } = require('apify-client');

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

    const run = await client.actor('daedal_quintuplet/espn-scores-scraper').call({
        "leagues": [
            "nba"
        ],
        "dateMode": "yesterday",
        "maxItems": 20
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    for (const game of items) {
        console.log(game.shortName, '|', game.awayTeam.score, '-', game.homeTeam.score, '|', game.status.description);
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
