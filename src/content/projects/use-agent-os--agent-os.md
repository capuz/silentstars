---
repo: "use-agent-os/agent-os"
name: "agent-os"
description: "The AI agent that trades for you. Open-source and local-first: onchain swaps, bridges, DCA, and stop-losses, with your keys on your machine."
readmeQualityOk: true
url: "https://github.com/use-agent-os/agent-os"
homepage: "https://useagentos.dev"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [72, 25]
topics: ["agentic-trading", "ai-agent", "ai-trading", "base", "crypto-trading", "dca", "defi", "desktop-app", "dex", "llm"]
stars: 83
forks: 58
openIssues: 16
closedIssues: 1373
watchers: 4
contributors: 38
recentReleases: 0
createdAt: "2026-07-13T07:30:45Z"
lastCommitAt: "2026-11-29T12:19:41Z"
lastReleaseAt: "2026-07-22T03:18:16Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 100
undervaluedScore: 42
maintainers: ["andreapn", "keyKQ"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef8ee88c7a04c9b2c23f130882f2b8ebb8446cf269915e0d5f86bd8ba204ab42/use-agent-os/agent-os"
---

# AgentOS — The AI Agent That Trades for You, on Your Machine, with Your Keys

  Your agent swaps, bridges, DCAs, and sets stop-losses on Base and Robinhood Chain.<br>
  The keys stay in an encrypted vault on your machine, and guardrails bound every order.

  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

---

## What it does

AgentOS is an open-source AI agent that holds its own EVM wallets and
trades through the [AgentOS DEX](#agentos-dex). Ask it in chat, or run the same order
yourself from the desktop Trading Desk or the CLI:

```sh
agentos trade swap --chain base --in ETH --out USDC --usd 5                # swap $5 of ETH
agentos trade dca create <token> --usd 20 --every 1w --cap 500              # buy $20 a week, stop at $500
agentos trade trigger create <token> --below 10% --sell --pct 50            # sell half if it drops 10%
agentos trade bridge quote --chain base --to-chain robinhood --token ETH --usd 20
```
