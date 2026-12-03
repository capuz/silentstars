---
repo: "DaizeDong/shopping-aggregator"
name: "shopping-aggregator"
description: "Thin orchestration Claude skill for consumer shopping price comparison — Amazon / eBay / Walmart / Target / Taobao / JD + price-history (Keepa / Camelcamelcamel / 慢慢买) + coupon stacks (Capital One Shopping / Karma / 购物党). Sister skill to market-intel."
readmeQualityOk: true
url: "https://github.com/DaizeDong/shopping-aggregator"
homepage: "https://daizedong.github.io/projects/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent", "ai", "ai-agent", "amazon", "claude", "claude-code", "claude-plugin", "claude-skill", "consumer", "coupon"]
stars: 9
forks: 0
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-15T12:10:48Z"
lastCommitAt: "2026-12-03T02:05:43Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 67
undervaluedScore: 39
maintainers: ["DaizeDong", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/811102d079fec1ef37ac4121cdb85aa1011f5abd22a823d6ec4dbfb0b17363a7/DaizeDong/shopping-aggregator"
---

# shopping-aggregator

**English** | [简体中文](https://github.com/DaizeDong/shopping-aggregator/blob/HEAD/README_CN.md)

Compare consumer purchases by what you would actually pay at checkout, with every price
read live, dated and verified, and buy on your explicit instruction.

## What It Is

shopping-aggregator is a Claude Code skill for consumer buying decisions: where to buy a
product, whether a price is a good deal, whether to wait for a sale, and which flight or
hotel rate is really cheapest. It routes a buy intent to the shopping domains in its
[source index](https://github.com/DaizeDong/shopping-aggregator/blob/HEAD/skills/shopping-aggregator/reference/sources-index.md) (US retail, Taobao
and JD, cross-border, coupons and extensions, travel and more), delegates live reads and
price history to the tools already on your host (Playwright, BigGo, Keepa and others), and
adds the shopping layer: matching the exact variant, ranking by landed cost after verified
discounts, grading seller and evidence, testing coupons in the cart, and listing every
channel it could not reach.
