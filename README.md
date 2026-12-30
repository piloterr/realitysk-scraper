<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=realitysk-scraper"><img src="images/banner.png" alt="Reality.sk Scraper API by Piloterr – scrape Reality.sk data as JSON" width="100%"></a>
</p>

# Reality.sk Scraper API

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/CFj3ph8aHU) [![Get API key](https://img.shields.io/badge/Piloterr-Get%20a%20free%20API%20key-111827)](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=realitysk-scraper) [![API docs](https://img.shields.io/badge/Docs-OpenAPI-0EA5E9)](https://app.piloterr.com/openapi) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Piloterr Reality.sk Scraper API** lets you extract public data from Reality.sk as **clean, structured JSON** — no proxies, headless browsers or HTML parsing to maintain. Endpoints available in production:

- **Reality.sk Property API** — Read one Reality.sk property from its URL: price, district, floor area, description, photos, attributes, contact name and agency.
- **Reality.sk Search API** — List Reality.sk properties from a listing path or URL, with price, district, type, floor area, dates and the next page.

Use it for listing monitoring, price benchmarks, stock sourcing or market analytics on second-hand and vehicle marketplaces.

| Endpoint | Path | Credits | What you get |
|---|---|---|---|
| [Reality.sk Property API](#realitysk-property-api) | `/v2/realitysk/property` | 100 | Read one Reality.sk property from its URL |
| [Reality.sk Search API](#realitysk-search-api) | `/v2/realitysk/search` | 100 | List Reality.sk properties from a listing path or URL, with price, district, type, floor area, dates and the next page. |

## Table of contents

- [How it works](#how-it-works)
- [Reality.sk Property API](#realitysk-property-api)
- [Reality.sk Search API](#realitysk-search-api)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Practical use cases](#practical-use-cases)
- [Why Piloterr?](#why-piloterr)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related scrapers](#related-scrapers)
- [Support](#support)

## How it works

1. **Create a free Piloterr account** and copy your API key from the [dashboard](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=realitysk-scraper).
2. **Send a `GET` (or `POST`) request** to `https://api.piloterr.com/v2/...` with the header `x-api-key: YOUR_API_KEY`.
3. **Receive structured JSON** — Piloterr handles rendering, proxies, retries and parsing.

```bash
export PILOTERR_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

> Every endpoint accepts both `GET` (query string) and `POST` (JSON body with the same fields).

## Reality.sk Property API

Read one Reality.sk property from its URL: price, district, floor area, description, photos, attributes, contact name and agency.

`GET | POST https://api.piloterr.com/v2/realitysk/property` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Full URL of one Reality.sk property, such as a url value returned by Reality.sk Search. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/realitysk/property",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://www.reality.sk/byty/prakticky-rieseny-3-izbovy-byt-67-m2-loggia-a-pivnica-topolcianska-petrzalka-pri-drazdiaku/JuyUYkukF3_/",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type RealitySkProperty = {
  id?: string;
  url?: string;
  area?: number;
  name?: string;
  image?: string;
  price?: number;
  images?: string[];
  category?: string;
  location?: string;
  attributes?: {
    name?: string;
    value?: string;
  }[];
  categories?: string[];
  description?: string;
  seller_name?: string;
  area_display?: string;
  price_display?: string;
  seller_company?: string;
};

const params = new URLSearchParams({
  "query": "https://www.reality.sk/byty/prakticky-rieseny-3-izbovy-byt-67-m2-loggia-a-pivnica-topolcianska-petrzalka-pri-drazdiaku/JuyUYkukF3_/",
});

const response = await fetch(`https://api.piloterr.com/v2/realitysk/property?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as RealitySkProperty;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/realitysk/property
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "https://www.reality.sk/byty/prakticky-rieseny-3-izbovy-byt-67-m2-loggia-a-pivnica-topolcianska-petrzalka-pri-drazdiaku/JuyUYkukF3_/"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "id": "JuyUYkukF3_",
  "url": "https://www.reality.sk/byty/prakticky-rieseny-3-izbovy-byt-67-m2-loggia-a-pivnica-topolcianska-petrzalka-pri-drazdiaku/JuyUYkukF3_/",
  "area": 67,
  "name": "Prakticky riešený 3-izbový byt, 67 m², loggia a pivnica – Topoľčianska, Petržalka pri Draždiaku",
  "image": "https://s.unitedclassifieds.sk/jul/MFjA009iC_fss?st=fQ78SdIlBqsbwctARjja_4ZrtOxcy2SpV6VanimBD_w&ts=1795194237&e=0",
  "price": 274900,
  "images": [
    "https://s.unitedclassifieds.sk/jul/MFjA009iC_fss?st=fQ78SdIlBqsbwctARjja_4ZrtOxcy2SpV6VanimBD_w&ts=1795194237&e=0",
    "https://s.unitedclassifieds.sk/jul/qKdf5YiTM_fss?st=9ufaSqvp0hbdhJma-cvHMjlQ0nzbrG3BDKzWfuJoxC8&ts=1795194237&e=0"
  ],
  "category": "Byty",
  "location": "Bratislava-Petržalka, Bratislavský kraj",
  "attributes": [
    {
      "name": "Úžitková plocha",
      "value": "67"
    },
    {
      "name": "Podlažie",
      "value": "10"
    }
  ],
  "categories": [
    "Byty",
    "Byty Bratislava-Petržalka"
  ],
  "description": "Popis: Realitná kancelária Metrixreal Vám exkluzívne ponúka na predaj prakticky riešený 3-izbový byt na Topoľčianskej ulici č. 3 v bratis…",
  "seller_name": "example",
  "area_display": "67 m²",
  "price_display": "274 900 €",
  "seller_company": "metrixreal s.r.o"
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `id` | string | Property code taken from the URL. |
| `url` | string | URL of the listing. |
| `area` | integer | Floor area in square metres. |
| `name` | string | Title of the listing. |
| `image` | string | URL of the main photo. |
| `price` | integer | Price in euros. |
| `images` | string[] | Photo URLs. |
| `category` | string | First level of the site breadcrumb. |
| `location` | string | District and region. |
| `attributes[]` | object[] | Property characteristics as name and value pairs, in Slovak. |
| `attributes[].name` | string |  |
| `attributes[].value` | string |  |
| `categories` | string[] | Breadcrumb levels, broad to narrow. |
| `description` | string | Listing text. |
| `seller_name` | string | Contact name shown on the listing. |
| `area_display` | string | Floor area with its unit. |
| `price_display` | string | Price as written on the page. |
| `seller_company` | string | Agency shown under the contact name. |

## Reality.sk Search API

List Reality.sk properties from a listing path or URL, with price, district, type, floor area, dates and the next page.

`GET | POST https://api.piloterr.com/v2/realitysk/search` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Reality.sk listing path or listing page URL. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/realitysk/search",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "byty/predaj",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type RealitySkSearch = {
  results?: {
    id?: string;
    url?: string;
    area?: number;
    name?: string;
    image?: string;
    price?: number;
    category?: string;
    location?: string;
    posted_at?: string;
    updated_at?: string;
    area_display?: string;
    price_display?: string;
    property_type?: string;
  }[];
  pagination?: {
    next?: string;
    page?: number;
    per_page?: number;
    total_pages?: unknown;
    total_results?: number;
  };
};

const params = new URLSearchParams({
  "query": "byty/predaj",
});

const response = await fetch(`https://api.piloterr.com/v2/realitysk/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as RealitySkSearch;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/realitysk/search
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "byty/predaj"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "results": [
    {
      "id": "JusejikKWSn",
      "url": "https://www.reality.sk/byty/keypoint-dizajnovy-1-5i-byt-pri-horskom-parku-pripraveny-na-investiciu-ci-okamzite-byvanie/JusejikKWSn/",
      "area": 37,
      "name": "KeyPoint | Dizajnový 1,5i byt pri Horskom parku, pripravený na investíciu či okamžité bývanie",
      "image": "https://img.unitedclassifieds.sk/foto/MzY4eDI0MS9maWx0ZXJzOnF1YWxpdHkoODApL2p1bA==/VjjmFNfjP_fss?st=w7Nvb0LtJf4d80KkYVA0Ch4oD-7XhRS5SKJMQ…",
      "price": 238000,
      "category": "Byty na predaj Bratislava-Staré Mesto",
      "location": "Bratislava-Staré Mesto",
      "posted_at": "2026-11-19",
      "updated_at": "2026-12-28",
      "area_display": "37 m²",
      "price_display": "238 000 €",
      "property_type": "1 izbový byt"
    },
    {
      "id": "JuxQGB9-dbv",
      "url": "https://www.reality.sk/byty/coskoro-v-ponuke-4i-byt-so-143-m2-na-bakosovej-ul-v-lamaci/JuxQGB9-dbv/",
      "area": 143,
      "name": "Čoskoro v ponuke: 4i byt so 143 m² na Bakošovej ul. v Lamači",
      "image": "https://img.unitedclassifieds.sk/foto/MzY4eDI0MS9maWx0ZXJzOnF1YWxpdHkoODApL2p1bA==/ycMXirNdt_fss?st=Yy3hZe2V2b3wJUgoIjT5IBpoiMjYxKpKKKvC_…",
      "price": null,
      "category": "Byty na predaj Bratislava-Lamač",
      "location": "Bratislava-Lamač",
      "posted_at": "2026-12-28",
      "updated_at": "2026-12-28",
      "area_display": "143 m²",
      "price_display": null,
      "property_type": "4 izbový byt"
    }
  ],
  "pagination": {
    "next": "https://www.reality.sk/byty/predaj/?page=2",
    "page": 1,
    "per_page": 24,
    "total_pages": null,
    "total_results": 15710
  }
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] | Listings of the page: id, name, url, price, location, property type, area, publication and update dates, category and image. |
| `results[].id` | string |  |
| `results[].url` | string |  |
| `results[].area` | integer |  |
| `results[].name` | string |  |
| `results[].image` | string |  |
| `results[].price` | integer |  |
| `results[].category` | string |  |
| `results[].location` | string |  |
| `results[].posted_at` | string |  |
| `results[].updated_at` | string |  |
| `results[].area_display` | string |  |
| `results[].price_display` | string |  |
| `results[].property_type` | string |  |
| `pagination` | object | Page number, listings on the page, total listings, total pages (always null) and next page URL. |
| `pagination.next` | string |  |
| `pagination.page` | integer |  |
| `pagination.per_page` | integer |  |
| `pagination.total_pages` | null |  |
| `pagination.total_results` | integer |  |

## Code examples in other languages

Ready-to-run examples live in the [`examples/`](examples) folder. Each one reads your key from the `PILOTERR_API_KEY` environment variable.

| Language | Property | Search |
|---|---|---|
| cURL (Bash) | [`property`](examples/curl/property.sh) | [`search`](examples/curl/search.sh) |
| PHP | [`property`](examples/php/property.php) | [`search`](examples/php/search.php) |
| C# | [`property`](examples/csharp/Property.cs) | [`search`](examples/csharp/Search.cs) |
| Go | [`property`](examples/go/property.go) | [`search`](examples/go/search.go) |
| Java | [`property`](examples/java/PropertyExample.java) | [`search`](examples/java/SearchExample.java) |
| Ruby | [`property`](examples/ruby/property.rb) | [`search`](examples/ruby/search.rb) |
| Node.js | [`property`](examples/nodejs/property.mjs) | [`search`](examples/nodejs/search.mjs) |

## Practical use cases

- **Listing monitoring** — Get alerted when new ads matching your criteria are published.
- **Price benchmarks** — Compute market prices per model, category or location.
- **Sourcing** — Find stock, vehicles, parts or equipment faster than manual browsing.
- **Market analytics** — Measure supply, turnover and pricing trends over time.
- **Data products** — Feed valuation models and dashboards with structured listings.

## Why Piloterr?

- **No infrastructure** — no proxies, headless browsers or CAPTCHA solving to run yourself.
- **Structured JSON** — stable, documented fields instead of brittle HTML selectors.
- **Pay per request** — transparent credit cost per endpoint, failed requests are retried for you.
- **One API key, hundreds of sources** — Reality.sk plus many other e-commerce, search and company data endpoints in the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=realitysk-scraper).
- **Any language** — plain HTTPS + JSON, with examples for Python, TypeScript, cURL, PHP, C#, Go, Java, Ruby and Node.js.
- **Run it over a list** — [Piloterr Dataflow](https://github.com/piloterr/dataflow) calls this API for every row of a CSV or a list, once or on a schedule, and returns the results as a file, an alert or a webhook.

## FAQ

### Is it legal to scrape Reality.sk?

Collecting publicly available data is generally allowed in many jurisdictions, but rules depend on your country, the data you collect and how you use it. Avoid personal data unless you have a lawful basis, respect the website's terms where they apply, and get legal advice for your specific use case. This is not legal advice.

### Do I need proxies or a headless browser?

No. Piloterr handles rendering, proxy rotation and retries on its side. You only send an HTTPS request with your `x-api-key` header and receive JSON.

### How much does a request cost?

Credits per call: `/v2/realitysk/property` **100**, `/v2/realitysk/search` **100**. See the [Piloterr website](https://www.piloterr.com?utm_source=github&utm_medium=referral&utm_campaign=realitysk-scraper) for plans.

### What data does the Reality.sk API return?

Each endpoint returns structured JSON: **Reality.sk Property** — `id`, `url`, `area`, `name`, `image`, `price`; **Reality.sk Search** — `results[]`, `results[].id`, `results[].url`, `results[].area`, `results[].name`, `results[].image`.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Piloterr from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@piloterr/sdk`](https://www.npmjs.com/package/@piloterr/sdk) | `npm install @piloterr/sdk` |
| Python | [`piloterr`](https://pypi.org/project/piloterr/) | `pip install piloterr` |
| Go | [`piloterr-go`](https://pkg.go.dev/github.com/piloterr/piloterr-go) | `go get github.com/piloterr/piloterr-go` |
| .NET | [`Piloterr`](https://www.nuget.org/packages/Piloterr) | `dotnet add package Piloterr` |
| Ruby | [`piloterr`](https://rubygems.org/gems/piloterr) | `gem install piloterr` |
| PHP | [`piloterr/sdk`](https://packagist.org/packages/piloterr/sdk) | `composer require piloterr/sdk` |
| Java | [`piloterr-java`](https://github.com/piloterr/piloterr-java) | build from source, see its README |
| CLI | [`@piloterr/cli`](https://www.npmjs.com/package/@piloterr/cli) | `npm install -g @piloterr/cli` |
| MCP server | [`@piloterr/mcp`](https://www.npmjs.com/package/@piloterr/mcp) | `npx -y @piloterr/mcp` |

## Related scrapers

- [Agriaffaires Scraper API](https://github.com/piloterr/agriaffaires-scraper)
- [AllKeyShop Scraper API](https://github.com/piloterr/allkeyshop-scraper)
- [Amber Scraper API](https://github.com/piloterr/amberstudent-scraper)
- [Aqar Scraper API](https://github.com/piloterr/aqar-scraper)
- [Arabam Scraper API](https://github.com/piloterr/arabam-scraper)
- [Artnet Scraper API](https://github.com/piloterr/artnet-scraper)
- [All Piloterr scrapers on GitHub](https://github.com/piloterr)

## Support

- 💬 Join the [Piloterr Discord](https://discord.gg/CFj3ph8aHU) to ask questions and share what you build.
- 📚 Browse the [API reference (OpenAPI)](https://app.piloterr.com/openapi) and the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=realitysk-scraper).
- 🔑 [Get your API key](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=realitysk-scraper).

---

<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=realitysk-scraper">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Piloterr" height="32">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=realitysk-scraper">Piloterr</a> — web scraping APIs for e-commerce, search, real estate and more, one API key.</sub>
</p>

<sub>Reality.sk is a trademark of its respective owner. This repository is not affiliated with or endorsed by Reality.sk. Examples are released under the MIT license.</sub>
