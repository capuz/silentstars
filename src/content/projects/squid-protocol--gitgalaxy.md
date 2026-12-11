---
repo: "squid-protocol/gitgalaxy"
name: "gitgalaxy"
description: "Evidence-backed COBOL-to-Java translation for mainframe estates (CICS, Db2, JCL), with per-program evidence levels. Built on an offline, LLM-free code scanner with SARIF and SBOM output."
readmeQualityOk: true
url: "https://github.com/squid-protocol/gitgalaxy"
homepage: "https://squid-protocol.github.io/gitgalaxy/"
language: "Python"
languages: ["Python"]
languagePcts: [86]
topics: ["codebase-analysis", "sbom", "zero-trust", "appsec", "cybersecurity", "devsecops", "legacy-modernization", "software-architecture", "static-analysis", "supply-chain-security"]
stars: 69
forks: 13
openIssues: 178
closedIssues: 2527
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2026-03-20T23:59:31Z"
lastCommitAt: "2026-12-11T19:37:10Z"
lastReleaseAt: "2026-07-05T15:59:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 44
maintainers: ["squid-protocol", "dependabot[bot]", "squid-shepherd[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f581655dd1f856d24b53a1d70aa44ca7cf57898cd3291aad2e5418a58023b0ec/squid-protocol/gitgalaxy"
discussionCount: 4
---

# GitGalaxy

### 66 languages read down to the function, at about 20,000 lines per second, with no build.

GitGalaxy scans a repository without building it and writes an architecture brief, a SQLite knowledge graph,
SARIF findings and an SBOM, for you or for your AI agents. It runs on your machine and installs no dependencies.
It is free for noncommercial use, and a company needs a commercial license.

---

## Quickstart

```bash
pip install gitgalaxy                              # zero install dependencies
export GITGALAXY_LICENSE_KEY="COMMUNITY_FREE_TIER" # free tier, for noncommercial use
galaxyscope path/to/repo                           # all seven reports
galaxyscope path/to/repo --llm-only                # just the architecture brief, for you or your agent
```

GitGalaxy needs Python 3.11 or newer. The free-tier key is for noncommercial use under the
[PolyForm Noncommercial license](#license). With it the scan prints a short noncommercial-use banner and
starts at once. Without a key the scan still runs, after a license notice and a 5-second wait. A company gets a commercial key from [joe@gitgalaxy.io](mailto:joe@gitgalaxy.io).
