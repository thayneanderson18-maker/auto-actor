# Dice Jobs Scraper

Tech jobs from Dice.com with full descriptions, skills and apply links included. Keyword, US location, date, employment, workplace, employer, Easy Apply and visa-sponsorship filters; searches over Dice's 750-job cap are split automatically; only-new mode for scheduled runs.

- Store page: https://apify.com/daedal_quintuplet/dice-jobs-scraper
- Price: $0.0005 per job ($0.50 per 1,000); the first 25 jobs of every run are free. Pay per result, nothing per month. Apify's free plan includes $5 of usage a month, enough to try it.
- Actor id for the API and clients: `daedal_quintuplet/dice-jobs-scraper`

## Input

| Field | Type | What it does | Example |
|---|---|---|---|
| `searchQueries` | array of strings | Job titles, skills or keywords, one search each. | `["python developer", "data engineer"]` |
| `location` | string | US city, state or ZIP code; empty for all of the US (remote included). | `"Austin, TX"` |
| `radius / radiusUnit` | integer / string | Distance around the location, in `mi` or `km`. | `50 / "mi"` |
| `postedDate` | string | Jobs posted today, in the last 3 or 7 days; `any` for all. | `"3days"` |
| `employmentTypes` | array of strings | e.g. `FULLTIME`, `CONTRACTS`. | `["FULLTIME"]` |
| `workplaceTypes` | array of strings | `Remote`, `Hybrid`, `On-Site`. | `["Remote", "Hybrid"]` |
| `employerTypes` | array of strings | e.g. `Direct Hire` to leave out staffing agencies. | `["Direct Hire"]` |
| `easyApply` | boolean | Only jobs with Dice Easy Apply. | `true` |
| `willingToSponsor` | boolean | Only jobs whose employer says it will sponsor a work visa. | `true` |
| `startUrls` | array of strings | dice.com search pages with filters, or single job pages. | `["https://www.dice.com/jobs?q=devops&filters.postedDate=THREE"]` |
| `includeDetails` | boolean | Open each job for the full description, skills, apply link and contract types (same price). | `true` |
| `maxResultsPerQuery` | integer | Most jobs per search; 0 for no limit. | `100` |
| `maxResults` | integer | Cap for the whole run; 0 for no cap. | `500` |
| `onlyNew` | boolean | Skip jobs an earlier run with the same `stateKey` returned (remembered 120 days). Ideal for schedules. | `true` |
| `stateKey` | string | Name of the memory `onlyNew` uses; one per schedule. | `"austin-python"` |

## Output

One row per result, saved to the run's dataset. Download as JSON, CSV or Excel from Apify, or read it with the examples below.

| Field | Example | Meaning |
|---|---|---|
| `id` | `"28662374-cd28-4e72-a13f-71d0a53c1e2d"` | Dice job id |
| `title` | `"Python Developer"` | Job title |
| `companyName` | `"Raas Infotek LLC"` | Employer |
| `location` | `"Austin, Texas, USA"` | Location |
| `salary` | `"Depends on Experience"` | Salary text as posted |
| `employmentType` | `"Contract"` | Employment type |
| `employerType` | `"Direct Hire"` | Direct hire or recruiter |
| `workSetting` | `"On-Site"` | Remote, Hybrid or On-Site |
| `isRemote` | `false` | Remote job |
| `easyApply` | `true` | Dice Easy Apply |
| `postedDate` | `"2026-11-30T14:36:53Z"` | When it was posted |
| `description` | `"Python Developer – Job Description…"` | Full description (with `includeDetails`) |
| `skills` | `["MongoDB", "Django", "Docker", …]` | Skills listed |
| `applyUrl` | `"https://www.dice.com/job-detail/…"` | Where to apply |
| `contractTypes` | `["CONTRACT_W2"]` | Contract types, for contract jobs |
| `validThrough` | `"2026-12-31T20:13:42.000Z"` | When the ad expires |
| `url` | `"https://www.dice.com/job-detail/28662374-…"` | Job page |
| `scrapedAt` | `"2026-12-01T23:21:18.062Z"` | When it was scraped |

## Run it

- [`example.py`](example.py): Python, with the official `apify-client` package.
- [`example.js`](example.js): Node.js, with the official `apify-client` package.
- [`n8n-make.md`](n8n-make.md): no-code, in n8n, Make or anything that can send an HTTP request.
- One HTTP call, no library:

```bash
curl -X POST "https://api.apify.com/v2/acts/daedal_quintuplet~dice-jobs-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"searchQueries": ["python developer"], "location": "Austin, TX", "maxResults": 20}'
```

## Typical uses

- A daily feed of new tech jobs for a skill and city with `onlyNew: true`.
- Finding employers willing to sponsor visas with `willingToSponsor: true`.
- Skill-demand research from the `skills` lists across many jobs.

## Notes

- Dice pages through at most 750 jobs per search; larger searches are split by filters automatically.
- Dice lists mainly US jobs; `location` takes US cities, states or ZIP codes.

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
