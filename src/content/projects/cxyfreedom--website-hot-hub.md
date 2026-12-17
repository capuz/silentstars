---
repo: "cxyfreedom/website-hot-hub"
name: "website-hot-hub"
description: "Records the hot lists from 36Kr, bilibili, GitHub, Douyin, Juejin, and WeChat Reading from 2023-10-25 to the present. Data is scraped once an hour and archived by day. Data from years before the current year is archived in Releases."
originalDescription: "记录 36Kr、bilibili、GitHub、抖音、掘金、微信读书平台从 2023-10-25 日至今的热点榜。每小时抓取一次数据，按天归档。非当年数据归档到 Releases 中"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/cxyfreedom/website-hot-hub"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 436
forks: 62
openIssues: 4
closedIssues: 1
watchers: 8
contributors: 1
recentReleases: 0
createdAt: "2023-10-25T14:31:11Z"
lastCommitAt: "2026-12-17T22:53:25Z"
lastReleaseAt: "2026-02-07T12:50:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 84
undervaluedScore: 31
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/c78e9db00ddec7611e42b04567db22a7a027b74f08330089609dfcf9ed89d17f/cxyfreedom/website-hot-hub"
---

# website-hot-hub

Records the hot lists from 36Kr, bilibili, GitHub, Douyin, Juejin, WeChat Reading, and Kuaishou from 2023-10-25 to the present. Data is scraped once an hour and [archived](https://github.com/cxyfreedom/website-hot-hub/blob/HEAD/archives) by day.

## Local Run

The project uses [uv](https://docs.astral.sh/uv/) to manage dependencies (Python 3.13):

```bash
uv sync                              # install dependencies
ENABLE_DEBUG_PRINT=true uv run python main.py   # scrape all sites and update the README
uv run python website_github.py      # run a single site on its own
```
