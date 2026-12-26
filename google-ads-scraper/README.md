# Google Ads Transparency Scraper

Ads from the Google Ads Transparency Center by domain, brand or advertiser ID: Search, YouTube, Shopping, Maps and Play ads with format, first and last shown, days served, preview, countries with dates, EU impressions and text-ad copy where Google keeps it as text. No login.

- Store page: https://apify.com/daedal_quintuplet/google-ads-scraper
- Price: $0.00075 per ad ($0.75 per 1,000); the first 25 ads of every run are free. Pay per result, nothing per month. Apify's free plan includes $5 of usage a month, enough to try it.
- Actor id for the API and clients: `daedal_quintuplet/google-ads-scraper`

## Input

| Field | Type | What it does | Example |
|---|---|---|---|
| `domains` | array of strings | Website domains the ads link to; finds ads from every advertiser account pointing there. | `["nike.com", "spotify.com"]` |
| `queries` | array of strings | Brand or company names, matched to the advertiser accounts Google suggests. | `["Spotify"]` |
| `advertiserIds` | array of strings | Google advertiser IDs (`AR` + about 20 digits). | `["AR18378488041124659201"]` |
| `startUrls` | array of strings | Advertiser, domain-search or single-ad URLs from adstransparency.google.com. | `["https://adstransparency.google.com/advertiser/AR18378488041124659201?region=US"]` |
| `region` | string | Country the ads were shown in (`US`, `GB`, …) or `anywhere`. | `"US"` |
| `adFormat` | string | `ALL`, `TEXT`, `IMAGE` or `VIDEO`. | `"VIDEO"` |
| `platforms` | array of strings | `SEARCH`, `YOUTUBE`, `SHOPPING`, `MAPS`, `PLAY`. | `["SEARCH", "YOUTUBE"]` |
| `startDate / endDate` | string | Only ads shown in this date range, `YYYY-MM-DD`. | `"2026-01-01" / "2026-03-31"` |
| `resultsLimit` | integer | Most ads per domain, advertiser, URL or name. | `100` |
| `maxAdvertisersPerQuery` | integer | For each brand name, how many advertiser accounts to collect (1–20). | `5` |
| `skipDetails` | boolean | Read only the ad list: no per-country stats, impressions or variations. | `false` |
| `includeAdText` | boolean | Add headline, display URL and description for text ads that Google keeps as an HTML preview (slower). Many text ads are stored only as an image and get no `adText`. | `true` |
| `onlyNew` | boolean | Skip ads returned before under the same `stateKey`. Ideal for schedules. | `true` |
| `stateKey` | string | Name of the memory `onlyNew` uses; one per schedule. | `"nike-weekly"` |

## Output

One row per result, saved to the run's dataset. Download as JSON, CSV or Excel from Apify, or read it with the examples below.

| Field | Example | Meaning |
|---|---|---|
| `adLibraryUrl` | `"https://adstransparency.google.com/advertiser/…/creative/…"` | The ad in the Transparency Center |
| `advertiserId` | `"AR10072600183532683265"` | Advertiser id |
| `advertiserName` | `"Hubspot, Inc."` | Advertiser |
| `creativeId` | `"CR16706195322736476161"` | Ad (creative) id |
| `format` | `"IMAGE"` | TEXT, IMAGE or VIDEO |
| `firstShown` | `"2026-03-12"` | First day shown |
| `lastShown` | `"2026-12-04"` | Last day shown |
| `numServedDays` | `252` | Days served |
| `previewUrl` | `"https://tpc.googlesyndication.com/archive/simgad/…"` | Preview of the ad |
| `paidFor` | `"Hubspot, Inc."` | Who paid for it |
| `variationCount` | `3` | Number of variations |
| `totalImpressions` | `{"lowerBound": 2000000, "upperBound": 2250000}` | Impression range, where Google publishes it (EU) |
| `totalSurfaceServingStats` | `[{"surfaceName": "YouTube", "impressions": …}, …]` | Impressions per Google platform |
| `regionStats` | `[{"regionName": "Ireland", "firstShown": …}, …]` | Countries with first and last dates |
| `adText` | `{"headline": …, "description": …}` | Text-ad copy (with `includeAdText`, only where Google keeps it as text) |
| `region` | `"GB"` | Region searched |
| `scrapedAt` | `"2026-12-04T23:07:49.014Z"` | When it was scraped |

## Run it

- [`example.py`](example.py): Python, with the official `apify-client` package.
- [`example.js`](example.js): Node.js, with the official `apify-client` package.
- [`n8n-make.md`](n8n-make.md): no-code, in n8n, Make or anything that can send an HTTP request.
- One HTTP call, no library:

```bash
curl -X POST "https://api.apify.com/v2/acts/daedal_quintuplet~google-ads-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["nike.com"], "region": "US", "resultsLimit": 20}'
```

## Typical uses

- Watching a competitor's new Google ads each week with `onlyNew: true`.
- Research on which formats and platforms a brand advertises on, and for how long.
- Collecting ad creatives and text copy for a market or campaign review.

## Notes

- Impression figures are the ranges Google publishes, mainly for ads shown in the EU.
- Brand-name searches can match unrelated advertiser accounts; use domains or advertiser IDs when you need exact matches.
- Google stores many text ads only as an archived image: those come without `adText`, and `previewUrl` points to the image. On 2026-12-21, 1 of 20 text ads of hubspot.com (US) had `adText`.

## Our other actors

- [Seek AU Job Scraper](https://apify.com/daedal_quintuplet/seek-au-job-scraper): **Not working at the moment:** SEEK has blocked automated access since 2026-12-16.
- [Seek NZ Job Scraper](https://apify.com/daedal_quintuplet/seek-nz-job-scraper): **Not working at the moment:** SEEK has blocked automated access since 2026-12-16.
- [Google Trends Scraper](https://apify.com/daedal_quintuplet/google-trends-scraper-all-widgets): Google Trends data for up to 20 keywords per run: interest over time, interest by region and related queries, as flat rows that drop straight into Sheets, a BI tool or an AI agent.
- [Google Jobs Scraper (US & UK)](https://apify.com/daedal_quintuplet/google-jobs-scraper): Google Jobs results for US and UK searches: title, company, location, salary, job type, the full description and the real apply links behind each listing.
- [Greenhouse Jobs Scraper](https://apify.com/daedal_quintuplet/greenhouse-jobs-scraper): Every open job from any company's Greenhouse job board: title, company, locations, departments, posted date, published salary range, full description and apply link.
- [Google Images Scraper](https://apify.com/daedal_quintuplet/google-images-scraper): Google Images search results: full-size image URL, width and height, thumbnail, title, source page and website.
- [Career Site Jobs Scraper](https://apify.com/daedal_quintuplet/career-site-jobs-scraper): Open jobs straight from company career sites on Lever, Ashby, SmartRecruiters, Workday and Workable: title, company, location, remote flag, salary, department, posted date, full description and apply link.
- [Flashscore Scraper](https://apify.com/daedal_quintuplet/flashscore-scraper): Results and fixtures from any Flashscore league, cup, tennis tournament or team page: scores, half-time, sets, quarters, rounds, dates, team IDs and logos.
- [Craigslist Scraper](https://apify.com/daedal_quintuplet/craigslist-scraper): Craigslist listings from any site and category: for sale, cars, housing, jobs, gigs and services.
- [Wappalyzer Alternative: Tech Stack Detector](https://apify.com/daedal_quintuplet/wappalyzer-tech-stack-detector): The technologies any website uses: CMS, ecommerce, analytics, JavaScript frameworks, CDN, hosting and email provider, from 7,700+ open-source fingerprints with evidence, versions and confidence.
- [Amazon Bestsellers Scraper](https://apify.com/daedal_quintuplet/amazon-bestsellers-scraper): Amazon Best Sellers and Hot New Releases: the full top 100 per list with rank, ASIN, name, price, currency, stars, ratings count, URL and image, for the US, UK, DE, FR, ES, IT, CA, AU, IN and JP stores.
- [AutoScout24 Scraper](https://apify.com/daedal_quintuplet/autoscout24-scraper): AutoScout24 car listings from 8 European countries: price, mileage, registration, fuel, power, equipment, description, photos and dealer details.
- [Flipkart Scraper](https://apify.com/daedal_quintuplet/flipkart-scraper): Flipkart search, category and product pages: title, brand, price, MRP, discount, rating, star breakdown, key specs, stock, images and URL.
- [Gumroad Scraper](https://apify.com/daedal_quintuplet/gumroad-scraper): Gumroad products from Discover searches, categories, tags, creator storefronts and product pages: name, price, USD price, rating, seller, type and link, with optional description, sales count and variants.
- [Built In Jobs Scraper](https://apify.com/daedal_quintuplet/builtin-jobs-scraper): Tech jobs from builtin.
- [TradingView Screener Scraper](https://apify.com/daedal_quintuplet/tradingview-screener-scraper): TradingView screener data for stocks in 45 markets, crypto, forex and futures: price, change, volume, market cap, P/E, RSI, MACD, moving averages, technical rating and performance.
- [Immoweb Scraper](https://apify.com/daedal_quintuplet/immoweb-scraper): Belgian real estate from Immoweb: houses, apartments, land and offices for sale or rent, with price, address, coordinates, bedrooms, living area, EPC, photos and agency, plus optional full details.
- [Luma Events Scraper](https://apify.com/daedal_quintuplet/luma-events-scraper): Events from Luma (lu.
- [Google Flights Scraper](https://apify.com/daedal_quintuplet/google-flights-scraper): Google Flights search results: give a route and date, get every itinerary with price, airline, flight numbers, stops, layovers, times, aircraft, legroom, CO2 and Google's price level.
- [Jobs.ch Scraper](https://apify.com/daedal_quintuplet/jobs-ch-scraper): Swiss jobs from jobs.
- [Dice Jobs Scraper](https://apify.com/daedal_quintuplet/dice-jobs-scraper): Tech jobs from Dice.
- [Eventbrite Scraper](https://apify.com/daedal_quintuplet/eventbrite-scraper): Eventbrite events by city, keyword, category, date and price: ticket price range, organizer, venue address and coordinates, full description and sales status.
- [YouTube Channel Scraper](https://apify.com/daedal_quintuplet/youtube-channel-scraper): YouTube channels: subscribers, total views, joined date and links, plus every video, Short and live stream with views, duration and age.
- [AliExpress Search Scraper](https://apify.com/daedal_quintuplet/aliexpress-search-scraper): AliExpress search results and category pages: price, original price, discount, units sold, rating, store, Choice badge, images and category.
- [Google Maps Scraper](https://apify.com/daedal_quintuplet/google-maps-scraper): Google Maps places by search term and location: name, category, address, phone, website, rating, review count, opening hours, coordinates and place IDs.
- [Telegram Channel Scraper](https://apify.com/daedal_quintuplet/telegram-channel-scraper): Messages from public Telegram channels without login: text, date, views, reactions, photos, videos, link previews, polls, links and hashtags, plus channel title and subscribers.
- [Bing Search Scraper](https://apify.com/daedal_quintuplet/bing-search-scraper): Bing search results for many keywords or Bing URLs: position, title, URL, displayed URL, site name, snippet, date and highlighted keywords, plus the total result count.
- [Yahoo Finance Scraper](https://apify.com/daedal_quintuplet/yahoo-finance-scraper): Yahoo Finance data for any ticker without an API key: price, change, market cap, P/E, dividends, margins, cash, debt, analyst targets, earnings date, sector and profile, plus optional OHLCV history with dividends and splits.
- [Google Autocomplete Scraper](https://apify.com/daedal_quintuplet/google-autocomplete-scraper): Google autocomplete (Google Suggest) keyword suggestions for any keyword, language and country, with Google's relevance score.
- [XING Jobs Scraper](https://apify.com/daedal_quintuplet/xing-jobs-scraper): XING jobs by keyword, location or search URL: title, company, salary range, employment type, career level, remote, full description, apply URL and dates.
- [Internshala Internships Scraper](https://apify.com/daedal_quintuplet/internshala-internships-scraper): Internshala internships and fresher jobs by keyword, category, city or URL: stipend or salary as numbers, duration, skills, perks, openings, applicants, apply-by date, description and company data, with an only-new mode for scheduled runs.
- [Foundit Jobs Scraper](https://apify.com/daedal_quintuplet/foundit-jobs-scraper): Jobs from Foundit (formerly Monster India) by keyword, city or search URL: title, company, location, experience range, salary when published, skills, industry, function, applicants, posted date and full description.
- [Redfin Homes Scraper](https://apify.com/daedal_quintuplet/redfin-homes-scraper): Redfin homes for sale and rentals from any Redfin search URL: price, beds, baths, square feet, lot size, year built, address, coordinates, MLS status, days on market and rent ranges.
- [Substack Posts Scraper](https://apify.com/daedal_quintuplet/substack-posts-scraper): Posts from any Substack newsletter (or custom domain), or a keyword search across all of Substack: title, date, full text of free posts as HTML and plain text, likes, comments, restacks, word count, tags and newsletter details, with an only-new mode for scheduled runs.
- [ESPN Scores Scraper](https://apify.com/daedal_quintuplet/espn-scores-scraper): ESPN scores, schedules and results for NBA, NFL, MLB, NHL, college sports, MLS, the Premier League and other football leagues: teams, scores by period, records, venue, TV channels and betting odds, with optional box-score stats and game leaders and a next-game mode for any team.
- [HelloWork Jobs Scraper](https://apify.com/daedal_quintuplet/hellowork-jobs-scraper): Job listings from HelloWork, a large French job board: title, company, salary range parsed into numbers in EUR, contract type (CDI, CDD, alternance, stage), remote mode, location down to postal code, skills, education, experience, sector and full description, with an only-new mode for scheduled runs.
- [Shopify Products Scraper](https://apify.com/daedal_quintuplet/shopify-products-scraper): Products from any Shopify store, collection or product link: title, price range, compare-at price, currency, stock, SKU, barcode, every variant, images, tags, vendor and dates, as one row per product or one per variant, with keyword filtering and an only-new mode that can also catch price and stock changes.
