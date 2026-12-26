# Career Site Jobs Scraper

Open jobs straight from company career sites on Lever, Ashby, SmartRecruiters, Workday and Workable: title, company, location, remote flag, salary, department, posted date, full description and apply link. Title, location, department, remote and date filters, plus an only-new mode for daily feeds.

- Store page: https://apify.com/daedal_quintuplet/career-site-jobs-scraper
- Price: $0.0015 per job ($1.50 per 1,000). Pay per result, nothing per month. Apify's free plan includes $5 of usage a month, enough to try it.
- Actor id for the API and clients: `daedal_quintuplet/career-site-jobs-scraper`

## Input

| Field | Type | What it does | Example |
|---|---|---|---|
| `companies` | array of strings | Career sites to scrape: the careers URL (e.g. `https://jobs.lever.co/spotify`) or `ats:name` (e.g. `ashby:notion`). A bare name is looked up on Lever, Ashby, SmartRecruiters and Workable. | `["https://jobs.lever.co/spotify", "ashby:notion"]` |
| `titleSearch` | array of strings | Keep only jobs whose title contains any of these words. | `["engineer", "data"]` |
| `titleExclusionSearch` | array of strings | Drop jobs whose title contains any of these words. | `["intern"]` |
| `locationSearch` | array of strings | Keep only jobs whose location contains any of these words. | `["London", "remote"]` |
| `departmentSearch` | array of strings | Keep only jobs whose department or team contains any of these words. Workday boards don't publish departments, so this drops Workday jobs. | `["engineering"]` |
| `remoteOnly` | boolean | Keep only jobs marked remote. | `false` |
| `postedWithinDays` | integer | Keep only jobs posted in the last N days. | `7` |
| `includeDescription` | boolean | Return the full description as text and HTML (one extra request per job on SmartRecruiters, Workday and Workable). | `true` |
| `maxItemsPerCompany` | integer | Stop after this many jobs from any one career site. | `100` |
| `maxItems` | integer | Stop after this many jobs in total. | `500` |
| `onlyNew` | boolean | Skip jobs already returned by earlier runs (remembered for 180 days in the `career-site-jobs-seen` store of your account). Ideal for schedules. | `false` |

## Output

One row per result, saved to the run's dataset. Download as JSON, CSV or Excel from Apify, or read it with the examples below.

| Field | Example | Meaning |
|---|---|---|
| `id` | `"2a55d6c9-c564-443a-be3e-a3851db5a93b"` | The career site's job id |
| `title` | `"Account Executive - Commercial, Spotify Technology"` | Job title |
| `organization` | `"Spotify"` | Company |
| `organization_url` | `"https://jobs.lever.co/spotify"` | The company's career site |
| `url` | `"https://jobs.lever.co/spotify/2a55d6c9-…"` | Link to the job ad |
| `apply_url` | `"https://jobs.lever.co/spotify/2a55d6c9-…/apply"` | Link to the application form |
| `date_posted` | `"2026-10-23T15:00:40.768Z"` | When the job was posted |
| `location` | `"New York, NY"` | Location text |
| `locations` | `["New York, NY"]` | Every location listed |
| `countries` | `["United States"]` | Countries |
| `remote_derived` | `false` | True when the job is marked remote or says remote in its location |
| `workplace_type` | `"Hybrid"` | On-site, Hybrid or Remote, when the site says |
| `employment_type` | `["Permanent"]` | Employment type |
| `departments` | `["Operations and Business Support", "Platform"]` | Departments or teams |
| `salary` | `null` | Salary when the career site publishes one |
| `description_text` | `"Spotify Technology is our business-to-business software team…"` | Full description as plain text |
| `description_html` | `"<div><p>Spotify Technology is…"` | Full description as HTML |
| `source` | `"lever"` | Which platform it came from: lever, ashby, smartrecruiters, workday or workable |
| `company_slug` | `"spotify"` | The company's id on that platform |
| `scrapedAt` | `"2026-11-09T23:24:13.443Z"` | When it was scraped |

## Run it

- [`example.py`](example.py): Python, with the official `apify-client` package.
- [`example.js`](example.js): Node.js, with the official `apify-client` package.
- [`n8n-make.md`](n8n-make.md): no-code, in n8n, Make or anything that can send an HTTP request.
- One HTTP call, no library:

```bash
curl -X POST "https://api.apify.com/v2/acts/daedal_quintuplet~career-site-jobs-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"companies": ["https://jobs.lever.co/spotify", "https://jobs.ashbyhq.com/notion"], "maxItems": 50}'
```

## Typical uses

- One daily feed of new openings across a list of target companies, whatever platform each one hires on, with `onlyNew: true`.
- Remote-job boards and newsletters, using `remoteOnly` and `postedWithinDays`.
- Tracking which teams a company is growing (`departments`) as a sales or investment signal.

## Notes

- Covers Lever, Ashby, SmartRecruiters, Workday and Workable. For Greenhouse boards, use our Greenhouse Jobs Scraper.
- Turn off `includeDescription` for faster, smaller runs when you only need titles and links.

## Our other actors

- [Seek AU Job Scraper](https://apify.com/daedal_quintuplet/seek-au-job-scraper): **Not working at the moment:** SEEK has blocked automated access since 2026-12-16.
- [Seek NZ Job Scraper](https://apify.com/daedal_quintuplet/seek-nz-job-scraper): **Not working at the moment:** SEEK has blocked automated access since 2026-12-16.
- [Google Trends Scraper](https://apify.com/daedal_quintuplet/google-trends-scraper-all-widgets): Google Trends data for up to 20 keywords per run: interest over time, interest by region and related queries, as flat rows that drop straight into Sheets, a BI tool or an AI agent.
- [Google Jobs Scraper (US & UK)](https://apify.com/daedal_quintuplet/google-jobs-scraper): Google Jobs results for US and UK searches: title, company, location, salary, job type, the full description and the real apply links behind each listing.
- [Greenhouse Jobs Scraper](https://apify.com/daedal_quintuplet/greenhouse-jobs-scraper): Every open job from any company's Greenhouse job board: title, company, locations, departments, posted date, published salary range, full description and apply link.
- [Google Images Scraper](https://apify.com/daedal_quintuplet/google-images-scraper): Google Images search results: full-size image URL, width and height, thumbnail, title, source page and website.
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
- [Google Ads Transparency Scraper](https://apify.com/daedal_quintuplet/google-ads-scraper): Ads from the Google Ads Transparency Center by domain, brand or advertiser ID: Search, YouTube, Shopping, Maps and Play ads with format, first and last shown, days served, preview, countries with dates, EU impressions and text-ad copy where Google keeps it as text.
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
