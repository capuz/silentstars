---
repo: "iran-market/iran-market.github.io"
name: "iran-market.github.io"
description: "Free API for prices of the dollar, gold, coins, currencies and Tether with real-time and historical JSON data | Free Iran market API for USD/IRR, gold, coin, crypto and exchange rates"
originalDescription: "API رایگان قیمت دلار، طلا، سکه، ارز و تتر با داده‌های لحظه‌ای و تاریخی JSON | Free Iran market API for USD/IRR, gold, coin, crypto and exchange rates"
descriptionLang: "fa"
readmeQualityOk: true
url: "https://github.com/iran-market/iran-market.github.io"
homepage: "https://iran-market.github.io/"
language: "JavaScript"
languages: ["JavaScript", "CSS", "HTML"]
languagePcts: [53, 26, 21]
topics: ["coin-price", "crypto-price", "currency-api", "exchange-rates", "financial-data", "free-api", "github-pages", "gold-price", "historical-data", "iran"]
stars: 31
forks: 2
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-02T00:53:47Z"
lastCommitAt: "2026-12-29T18:00:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 44
maintainers: ["MahdiGraph"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1400874235/0ad5319d-5f7e-468b-8998-943ceb0878be"
---

·
    ·
    ·

Free-market dollar, euro, gold, coins, Tether, cryptocurrencies, the total index of the Tehran Stock Exchange, oil, metals and grains: over a thousand prices and 129 daily historical series, for websites, bots, apps, dashboards or research. Read the file and use it.

```js
const url = 'https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/popular.json';
const response = await fetch(url);
if (!response.ok) throw new Error(`HTTP ${response.status}`);

const { data } = await response.json();
const item = data.find((row) => row.symbol === 'USD_IRR_FREE');

console.log(item.price, item.currency, item.timestamp_tehran);
```

```python
import requests

url = "https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/popular.json"
response = requests.get(url, timeout=20)
response.raise_for_status()

rows = response.json()["data"]
item = next(row for row in rows if row["symbol"] == "USD_IRR_FREE")

print(item["price"], item["currency"], item["timestamp_tehran"])
```
