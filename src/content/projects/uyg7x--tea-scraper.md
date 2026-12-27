---
repo: "uyg7x/Tea_Scraper"
name: "Tea_Scraper"
description: "The Tea Scraper is an AI-powered, resilient e-commerce price comparison engine that never breaks. Unlike traditional scrapers that crash when websites change their layouts, this system uses a 6-strategy fallback cascade: JSON-LD, CSS, Regex, Fuzzy Self-Healing, Google Gemini, and CoE Qwen AI."
readmeQualityOk: true
url: "https://github.com/uyg7x/Tea_Scraper"
language: "Python"
languages: ["Python"]
languagePcts: [84]
stars: 6
forks: 2
openIssues: 0
closedIssues: 57
watchers: 2
contributors: 4
recentReleases: 1
createdAt: "2026-08-11T16:16:35Z"
lastCommitAt: "2026-12-27T18:28:06Z"
lastReleaseAt: "2026-10-24T17:44:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 60
maintainers: ["uyg7x", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1331120877/02b3eb86-9718-42ec-816f-6f437e29661f"
---

# Tea Scraper

An AI agent that searches online shops and sends you the products and prices.

1. Opens each shop in a real browser.
2. Reads products with saved CSS selectors.
3. If they fail (new or changed layout), the AI (Groq or Gemini) finds new selectors. Names and prices are always read from the page, never written by the AI.
4. A review agent removes duplicates and unrelated items. It can only remove, never add or change.
5. Sends the 5 cheapest per shop by Telegram or email, and saves all to `data/*.csv`.

## Setup (Python 3.12 or 3.13)

```bash
pip install -r requirements.txt
python -m camoufox fetch
python agent.py           # asks what to search (and your Groq or Gemini key if not saved)
```

For Telegram or email, copy `.env.example` to `.env` and fill it in. To skip the questions:

```bash
python agent.py "assam tea" --sites amazon flipkart
```

If a shop asks for cookies or a login, run `python tools/refresh_all.py amazon` once.

## Use it without the terminal (Windows)

After setup, double-click `start.bat`. Type what you want in the search box and press **Search**. The first time, paste your API key in the box that appears.
