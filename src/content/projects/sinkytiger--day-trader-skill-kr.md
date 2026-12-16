---
repo: "sinkytiger/day-trader-skill-kr"
name: "day-trader-skill-kr"
description: "Claude Code skills that check one Korean stock (KOSPI/KOSDAQ) day trade before you buy: stop and target first, 10,000 replays, size from max loss, PASS/BLOCK risk check, paper-only orders. Offline demo. 17 Claude skills for checking domestic stock day trades. Korean port of Jakeschincariol/day-trader-skill."
originalDescription: "Claude Code skills that check one Korean stock (KOSPI/KOSDAQ) day trade before you buy: stop and target first, 10,000 replays, size from max loss, PASS/BLOCK risk check, paper-only orders. Offline demo. 국내 주식 단타 점검 Claude 스킬 17종. Korean port of Jakeschincariol/day-trader-skill."
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/sinkytiger/day-trader-skill-kr"
homepage: "https://sinkytiger.github.io/day-trader-skill-kr/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["backtesting", "claude-code", "claude-skills", "dart", "kosdaq", "kospi", "krx", "quant", "agent-skills", "claude-code-plugin"]
stars: 15
forks: 8
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-10-29T01:59:09Z"
lastCommitAt: "2026-12-16T01:45:19Z"
lastReleaseAt: "2026-12-15T23:55:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 77
undervaluedScore: 50
maintainers: ["sinkytiger"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1437837522/62db4ac3-0f5b-4313-acc1-bf287a71159c"
---

# day-trader-skill-kr

**Korean** | [English](https://github.com/sinkytiger/day-trader-skill-kr/blob/HEAD/README.en.md)

These are 17 Claude Code skills that check a single domestic stock (KOSPI/KOSDAQ) day trade with numbers before you buy it. When you tell Claude "look at today's market for me," it finds signals on the chart, sets the stop-loss and target prices first, replays the rest of the session 10,000 times, sizes the position from the maximum loss, and BLOCKs any trade that exceeds the limits. Python does the calculations; Claude does not make the decisions. Orders are placed only on a Korea Investment & Securities paper-trading account, and every buy order requires three layers of approval. It uses only the Python standard library, so there are no separate packages to install.

**Try it without a key.** It runs on three synthetic stocks, uses no network and no keys, and finishes in about 20 seconds.

```bash
git clone https://github.com/sinkytiger/day-trader-skill-kr.git && cd day-trader-skill-kr && python krcommon/demo.py
```
