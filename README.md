<p align="center">
  <a href="https://www.piloterr.com"><img src="images/banner.png" alt="Reality.sk Scraper API by Piloterr – scrape Reality.sk data as JSON" width="100%"></a>
</p>

# Reality.sk Scraper API

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/CFj3ph8aHU) [![Get API key](https://img.shields.io/badge/Piloterr-Get%20a%20free%20API%20key-111827)](https://app.piloterr.com) [![API docs](https://img.shields.io/badge/Docs-OpenAPI-0EA5E9)](https://app.piloterr.com/openapi) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Piloterr Reality.sk Scraper API** lets you extract public data from Reality.sk as **clean, structured JSON** — no proxies, headless browsers or HTML parsing to maintain. Endpoints available in production:

- **Reality.sk Property API** — Read one Reality.sk home from its URL, including price, place, floor area, description, and the agent.
- **Reality.sk Search API** — List homes on Reality.sk for a path or a listing URL, with price, place, floor area, and the publish date.

Use it for listing monitoring, price benchmarks, stock sourcing or market analytics on second-hand and vehicle marketplaces.

| Endpoint | Path | Credits | What you get |
|---|---|---|---|
| [Reality.sk Property API](#realitysk-property-api) | `/v2/realitysk/property` | 100 | Read one Reality.sk home from its URL, including price, place, floor area, description, and the agent. |
| [Reality.sk Search API](#realitysk-search-api) | `/v2/realitysk/search` | 100 | List homes on Reality.sk for a path or a listing URL, with price, place, floor area, and the publish date. |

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

1. **Create a free Piloterr account** and copy your API key from the [dashboard](https://app.piloterr.com).
2. **Send a `GET` (or `POST`) request** to `https://api.piloterr.com/v2/...` with the header `x-api-key: YOUR_API_KEY`.
3. **Receive structured JSON** — Piloterr handles rendering, proxies, retries and parsing.

```bash
export PILOTERR_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

> Every endpoint accepts both `GET` (query string) and `POST` (JSON body with the same fields).

## Reality.sk Property API

Read one Reality.sk home from its URL, including price, place, floor area, description, and the agent.

`GET | POST https://api.piloterr.com/v2/realitysk/property` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Property URL. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/realitysk/property",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://www.reality.sk/pozemky/na-predaj-pravidelny-obdlznikovy-pozemok-s-vymerou-404-m2-v-obci-velky-biel-priamo-pri-bielskom-jazere/JuOWhZ3wvmS/",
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
  category?: string;
  location?: string;
  attributes?: {
    name?: string;
    value?: string;
  }[];
  description?: string;
  seller_name?: string;
  area_display?: string;
  price_display?: string;
  seller_company?: string;
};

const params = new URLSearchParams({
  "query": "https://www.reality.sk/pozemky/na-predaj-pravidelny-obdlznikovy-pozemok-s-vymerou-404-m2-v-obci-velky-biel-priamo-pri-bielskom-jazere/JuOWhZ3wvmS/",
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

{"query": "https://www.reality.sk/pozemky/na-predaj-pravidelny-obdlznikovy-pozemok-s-vymerou-404-m2-v-obci-velky-biel-priamo-pri-bielskom-jazere/JuOWhZ3wvmS/"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "id": "JuOWhZ3wvmS",
  "url": "https://www.reality.sk/pozemky/na-predaj-pravidelny-obdlznikovy-pozemok-s-vymerou-404-m2-v-obci-velky-biel-priamo-pri-bielskom-jazere/JuO…",
  "area": 404,
  "name": "Na predaj pravidelný obdĺžnikový pozemok s výmerou 404 m2 v obci Veľký Biel priamo pri Bielskom jazere",
  "image": "https://s.unitedclassifieds.sk/jul/T1Tr1Ydy2L_fss?st=ljK7dayNi1afP1qdXQVofDXZFa60068aI3jBt4jX4ww&ts=1792687821&e=0",
  "price": 52000,
  "category": "Pozemky",
  "location": "Veľký Biel, Bratislavský kraj",
  "attributes": [
    {
      "name": "Vlastníctvo",
      "value": "Osobné"
    },
    {
      "name": "Plocha pozemku",
      "value": "404"
    }
  ],
  "description": "Na predaj pravidelný obdĺžnikový pozemok s výmerou 404 m2 v obci Veľký Biel priamo pri Bielskom jazere okres Senec.",
  "seller_name": "example",
  "area_display": "404 m²",
  "price_display": "52 000 €",
  "seller_company": "TOSG s. r. o."
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `id` | string |  |
| `url` | string |  |
| `area` | integer |  |
| `name` | string |  |
| `image` | string |  |
| `price` | integer |  |
| `category` | string |  |
| `location` | string |  |
| `attributes[]` | object[] |  |
| `attributes[].name` | string |  |
| `attributes[].value` | string |  |
| `description` | string |  |
| `seller_name` | string |  |
| `area_display` | string |  |
| `price_display` | string |  |
| `seller_company` | string |  |

## Reality.sk Search API

List homes on Reality.sk for a path or a listing URL, with price, place, floor area, and the publish date.

`GET | POST https://api.piloterr.com/v2/realitysk/search` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Path or a Reality.sk listing URL. |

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
      "id": "Ju1em306eYK",
      "url": "https://www.reality.sk/byty/na-predaj-dizajnovy-2-izbovy-byt-v-novostavbe-liget-bratislava-petrzalka/Ju1em306eYK/",
      "area": 55.5,
      "name": "Na predaj dizajnový 2-izbový byt v novostavbe LIGET – Bratislava, Petržalka",
      "image": "https://img.unitedclassifieds.sk/foto/MzY4eDI0MS9maWx0ZXJzOnF1YWxpdHkoODApL2p1bA==/DMOcQKFBs_fss?st=RhHv_Sb5g1enyzePtOsDUowq38A-SKV9PrkC1…",
      "price": 339900,
      "category": "Byty na predaj Bratislava-Petržalka",
      "location": "Bratislava-Petržalka",
      "posted_at": "2026-12-18",
      "updated_at": "2026-12-18",
      "area_display": "55,5 m²",
      "price_display": "339 900 €",
      "property_type": "2 izbový byt"
    }
  ],
  "pagination": {
    "next": "https://www.reality.sk/byty/predaj/?page=2",
    "page": 1,
    "per_page": 24,
    "total_pages": null,
    "total_results": 16062
  }
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] |  |
| `results[].id` | string |  |
| `results[].url` | string |  |
| `results[].area` | number |  |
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
| `pagination` | object |  |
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
- **One API key, hundreds of sources** — Reality.sk plus many other e-commerce, search and company data endpoints in the [Piloterr library](https://www.piloterr.com/library).
- **Any language** — plain HTTPS + JSON, with examples for Python, TypeScript, cURL, PHP, C#, Go, Java, Ruby and Node.js.
- **Run it over a list** — [Piloterr Dataflow](https://github.com/piloterr/dataflow) calls this API for every row of a CSV or a list, once or on a schedule, and returns the results as a file, an alert or a webhook.

## FAQ

### Is it legal to scrape Reality.sk?

Collecting publicly available data is generally allowed in many jurisdictions, but rules depend on your country, the data you collect and how you use it. Avoid personal data unless you have a lawful basis, respect the website's terms where they apply, and get legal advice for your specific use case. This is not legal advice.

### Do I need proxies or a headless browser?

No. Piloterr handles rendering, proxy rotation and retries on its side. You only send an HTTPS request with your `x-api-key` header and receive JSON.

### How much does a request cost?

Credits per call: `/v2/realitysk/property` **100**, `/v2/realitysk/search` **100**. See the [Piloterr website](https://www.piloterr.com) for plans.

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

- [Aqar Scraper API](https://github.com/piloterr/aqar-scraper)
- [Automobile.tn Scraper API](https://github.com/piloterr/automobiletn-scraper)
- [Autoplius Scraper API](https://github.com/piloterr/autoplius-scraper)
- [AutoScout24 Scraper API](https://github.com/piloterr/autoscout24-scraper)
- [Autotalli Scraper API](https://github.com/piloterr/autotalli-scraper)
- [Autotrader Scraper API](https://github.com/piloterr/autotrader-scraper)
- [All Piloterr scrapers on GitHub](https://github.com/piloterr)

## Support

- 💬 Join the [Piloterr Discord](https://discord.gg/CFj3ph8aHU) to ask questions and share what you build.
- 📚 Browse the [API reference (OpenAPI)](https://app.piloterr.com/openapi) and the [Piloterr library](https://www.piloterr.com/library).
- 🔑 [Get your API key](https://app.piloterr.com).

---

<p align="center">
  <a href="https://www.piloterr.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Piloterr" height="32">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.piloterr.com">Piloterr</a> — web scraping APIs for e-commerce, search, real estate and more, one API key.</sub>
</p>

<sub>Reality.sk is a trademark of its respective owner. This repository is not affiliated with or endorsed by Reality.sk. Examples are released under the MIT license.</sub>
