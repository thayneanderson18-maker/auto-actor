# Luma Events Scraper

Events from Luma (lu.ma): cities, categories, community calendars, search and single events. Name, dates, venue and GPS, ticket prices and tiers, guest count, sold-out status, organizer calendar and description, with an only-new mode for scheduled runs.

- Store page: https://apify.com/daedal_quintuplet/luma-events-scraper
- Price: $0.001 per event ($1 per 1,000); the first 25 events of every run are free. Pay per result, nothing per month. Apify's free plan includes $5 of usage a month, enough to try it.
- Actor id for the API and clients: `daedal_quintuplet/luma-events-scraper`

## Input

| Field | Type | What it does | Example |
|---|---|---|---|
| `cities` | array of strings | Luma city handles, e.g. `sf`, `nyc`, `london`, `berlin`. | `["nyc", "london"]` |
| `categories` | array of strings | Luma categories: `ai`, `arts`, `books`, `climate`, `crypto`, `family`, `fitness`, `food`, `games`, `running`, `tech`, `wellness`. | `["ai", "crypto"]` |
| `startUrls` | array of strings | Any public Luma link: an event, a community calendar, a city, a city and category, or a category. | `["https://luma.com/sf"]` |
| `searchQueries` | array of strings | Free-text searches, worldwide or within `cities`. | `["hackathon"]` |
| `dateFrom / dateTo` | string | Only events starting in this date range (YYYY-MM-DD). | `"2026-12-01" / "2026-12-31"` |
| `eventType` | string | All, `in_person` or virtual events only. | `"in_person"` |
| `pricing` | string | All, free or `paid` events only. | `"paid"` |
| `includePastEvents` | boolean | For calendar URLs: also read past events. | `true` |
| `includeDetails` | boolean | Read each event's page for the description, categories and ticket types (one extra request per event). | `true` |
| `maxResults` | integer | Stop after this many events; 0 for no limit. | `200` |
| `maxEventsPerSource` | integer | Cap per URL, city, city-category pair or search. | `50` |
| `onlyNew` | boolean | Return only events that earlier runs with the same `stateKey` didn't return. Ideal for schedules. | `true` |
| `stateKey` | string | Name of the memory `onlyNew` uses; one per scheduled search. | `"nyc-ai"` |

## Output

One row per result, saved to the run's dataset. Download as JSON, CSV or Excel from Apify, or read it with the examples below.

| Field | Example | Meaning |
|---|---|---|
| `eventId` | `"evt-48QDg92GXfhjzwT"` | Luma event id |
| `eventUrl` | `"https://luma.com/gl8rycz0"` | Event page |
| `name` | `"Context Engineering Guild of New York City: November Edition"` | Event name |
| `description` | `"NYC IRL community for advanced practitioners…"` | Description (with `includeDetails`) |
| `startAt` | `"2026-11-29T19:00:00.000Z"` | Start (UTC) |
| `endAt` | `"2026-11-29T22:00:00.000Z"` | End (UTC) |
| `timezone` | `"America/New_York"` | Event time zone |
| `eventType` | `"in_person"` | In person or virtual |
| `categoryNames` | `["AI"]` | Luma categories |
| `city` | `"Brooklyn"` | City |
| `country` | `"United States"` | Country |
| `location` | `{"neighborhood": "Williamsburg", "city": "Brooklyn", …}` | Venue details and coordinates, as far as the organizer shares them |
| `organizer` | `{"type": "calendar", "name": "Context Engineering Guild of New York City", …}` | Organizing calendar |
| `ticketing` | `{"isFree": true, "isSoldOut": false, "minPrice": 0, …}` | Free or paid, sold out, approval needed, price range |
| `ticketTypes` | `[{"name": "Standard", "type": "free", "price": 0, …}]` | Ticket tiers (with `includeDetails`) |
| `guestCount` | `170` | Number of guests |
| `coverUrl` | `"https://images.lumacdn.com/event-covers/…png"` | Cover image |
| `scrapedAt` | `"2026-11-28T23:19:21.252Z"` | When it was scraped |

## Run it

- [`example.py`](example.py): Python, with the official `apify-client` package.
- [`example.js`](example.js): Node.js, with the official `apify-client` package.
- [`n8n-make.md`](n8n-make.md): no-code, in n8n, Make or anything that can send an HTTP request.
- One HTTP call, no library:

```bash
curl -X POST "https://api.apify.com/v2/acts/daedal_quintuplet~luma-events-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"cities": ["nyc"], "maxResults": 20}'
```

## Typical uses

- A weekly digest of new events in your city with `onlyNew: true`.
- Event calendars for a newsletter, Slack channel or community site.
- Market research on which event types, prices and cities draw the most guests.

## Notes

- Category feeds follow Luma's own discover pages, which mix in other events: in a test on 29 Nov 2026, 5 of the first 20 events from the NYC `ai` feed were tagged AI. Filter on `categoryNames` if you need strict categories.
- City, category and search feeds hold upcoming events only; use a calendar URL with `includePastEvents` for past events.
- Venue details are only as precise as the organizer makes them public (some events hide the address until you register).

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
