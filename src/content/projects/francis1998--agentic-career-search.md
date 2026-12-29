---
repo: "Francis1998/agentic-career-search"
name: "agentic-career-search"
description: "Discover jobs, inspect rankings, track applications, find free windows between interviews and compare multi-year offers. Includes a read-only MCP server. No automatic applications or calendar writes."
readmeQualityOk: true
url: "https://github.com/Francis1998/agentic-career-search"
homepage: "https://github.com/Francis1998/agentic-career-search#why-this-exists"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["career-tools", "fastapi", "job-search", "agentic-workflow", "atom-feed", "ats", "explainable-ai", "greenhouse", "job-search-api", "lever"]
stars: 103
forks: 17
openIssues: 7
closedIssues: 0
watchers: 13
contributors: 2
recentReleases: 0
createdAt: "2026-06-21T04:57:42Z"
lastCommitAt: "2026-12-29T18:01:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 26
maintainers: ["Francis1998"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d0755470ed5e5ce8088a881447ca76fee21aef0a0463540b70530619d440989/Francis1998/agentic-career-search"
---

# agentic-career-search

   

**An agentic job-discovery backend that explains every decision.** Point it at public
career boards (119 ATS and job-board adapters: Greenhouse, Lever, Workday, Ashby,
SmartRecruiters, schema.org JSON-LD and more). A worker runs cancellable discovery runs
that score every posting and record why, then you search, export and subscribe to the
results. It does not apply to jobs.

## Try the agent on a three-job board

Which job best fits the search **remote Python backend engineer**? Which best fits a
profile with **Python, Kubernetes and platform engineering**? Run both rankings on the
same [synthetic board](https://github.com/Francis1998/agentic-career-search/blob/HEAD/examples/discovery/board.html):

```bash
git clone https://github.com/Francis1998/agentic-career-search.git && cd agentic-career-search
uv sync --extra dev --frozen
uv run --offline --frozen python scripts/demo_discovery.py
```

The demo registers a source with `POST /source-configs` and queues it with `POST /runs`.
The worker's JSON-LD adapter reads one page on loopback; no rows or scores are seeded.
After dependency installation you need no Internet access, API keys or personal data.
