---
repo: "gethardcount/hardcount"
name: "hardcount"
description: "Open-source prepaid credit and usage billing for AI. Customers buy credit by card, tokens are priced per model, and your LLM gateway stops them when credit runs out. Self-hosted, Go and Postgres."
readmeQualityOk: true
url: "https://github.com/gethardcount/hardcount"
homepage: "https://gethardcount.com"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [74, 22]
topics: ["billing", "billing-engine", "go", "invoicing", "metering", "stripe", "usage-based-billing", "ai", "llm", "postgresql"]
stars: 8
forks: 10
openIssues: 44
closedIssues: 184
watchers: 1
contributors: 5
recentReleases: 6
createdAt: "2026-04-07T09:30:36Z"
lastCommitAt: "2026-12-22T20:00:53Z"
lastReleaseAt: "2026-10-17T12:29:07Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 96
undervaluedScore: 84
maintainers: ["sagarsuperuser"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1203696212/bcc91046-d698-484f-8e47-b3fdf9d6bb60"
discussionCount: 3
---

Your customers buy credit first, and your gateway stops them when it runs out.</p>

Hardcount is billing software you run on your own servers. It sells your customers prepaid credit, prices the AI tokens they use, and tells your gateway when a customer's credit has run out. Each month it invoices the usage and pays the invoice from the credit. You also see what each customer costs you.

It is one program with a dashboard, and needs Postgres and Redis. It is free and open source (MIT). There is no paid edition and no fee on what you bill. Stripe charges its normal card fee. [Why Hardcount exists →](https://github.com/gethardcount/hardcount/blob/HEAD/docs/why-hardcount.md)

## Who it is for

Teams that resell model access to their own customers through an LLM gateway, such as LiteLLM, and want to be paid before the tokens are used. One engineer can run it.

Hardcount does that one job. It is not a general subscription billing system. A plan is the list of prices a customer pays for usage, and each customer needs one. It has no fixed fee, and usage is never charged to a card. [Is it right for you? →](#is-hardcount-right-for-you)

---
