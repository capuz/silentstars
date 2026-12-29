---
repo: "bug-ops/scrape-rs"
name: "scrape-rs"
description: "🦀 High-performance HTML parsing library. Rust core with native bindings for Python, Node.js & WASM. SIMD-accelerated, memory-safe, consistent API everywhere."
readmeQualityOk: true
url: "https://github.com/bug-ops/scrape-rs"
homepage: "https://bug-ops.github.io/scrape-rs/"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["beautifulsoup", "cheerio", "css-selectors", "dom-parser", "html-parser", "html5", "python", "rust", "scraping", "simd"]
stars: 10
forks: 1
openIssues: 18
closedIssues: 165
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-15T19:06:08Z"
lastCommitAt: "2026-12-29T17:59:36Z"
lastReleaseAt: "2026-06-13T10:13:05Z"
status: "thriving"
tags: ["under_pressure"]
healthScore: 96
undervaluedScore: 71
maintainers: ["dependabot[bot]", "bug-ops", "Pybsama"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b6ffee30a56215f632000f7da81025b8bd57cadb46500b9a7968a3858cc1023/bug-ops/scrape-rs"
---

# fast-scrape

High-performance HTML parsing for Rust, Python, Node.js, and browsers. **8x faster** than BeautifulSoup4, **2x faster** than Cheerio, with **native-comparable** WASM performance.

```
pip install fast-scrape          # Python
npm install @fast-scrape/node    # Node.js
npm install @fast-scrape/wasm    # Browser/WASM
cargo add scrape-core            # Rust library
cargo install scrape-cli         # CLI tool
```

## Quick start

Requires Python 3.11 or later.

```python
from scrape_rs import Soup

soup = Soup("<html><body><div class='content'>Hello</div></body></html>")

div = soup.find("div")
print(div.text)  # Hello

for el in soup.select("div.content"):
    print(el.inner_html)
```

```javascript
import { Soup } from '@fast-scrape/node';

const soup = new Soup("<html><body><div class='content'>Hello</div></body></html>");

const div = soup.find("div");
console.log(div.text);  // Hello

for (const el of soup.select("div.content")) {
    console.log(el.innerHTML);
}
```
