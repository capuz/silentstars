---
repo: "HarshDubey23/SELLABLE"
name: "SELLABLE"
description: "Check whether an AI agent can buy from your online store. Also tests shopping agents against signed budgets. Free and open source, no account needed."
readmeQualityOk: true
url: "https://github.com/HarshDubey23/SELLABLE"
homepage: "https://sellable-mcp.vercel.app/"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["agentic-commerce", "ai-agents", "llm-security", "mcp", "prompt-injection", "agentic-workflows", "ecommerce-ai", "mcp-server", "prompt-injection-defense", "fastapi"]
stars: 7
forks: 61
openIssues: 67
closedIssues: 137
watchers: 0
contributors: 61
recentReleases: 7
createdAt: "2026-10-15T21:03:45Z"
lastCommitAt: "2026-12-28T07:57:00Z"
lastReleaseAt: "2026-12-26T11:23:32Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 93
undervaluedScore: 76
maintainers: ["HarshDubey23", "Meenu55", "SaltGardenia"]
openGraphImageUrl: "https://opengraph.githubassets.com/049c6eb5ca6c13ff87d53d0facb9c1ecfdef8d5afbdd12536ebfbbad0c3ca69c/HarshDubey23/SELLABLE"
discussionCount: 4
---

# SELLABLE

**Can an AI agent buy from your store?** [Check it in your browser](https://sellable-mcp.vercel.app/) or with one command:

```sh
uvx sellable-mcp@latest check www.your-store.com
```

Assistants now shop through a store's agent endpoint instead of its web pages. When that path breaks, the storefront still looks fine and your analytics stay quiet. SELLABLE shops the store the way an agent does, stops before checkout and shows what broke:

```text
www.your-store.com, buyer in US

  ok    profile   UCP 2026-08-25, agents can connect
  ok    search    10 products, 66 variants with a price and stock state
  FAIL  cart      Lounge Bundle: search says in stock at 178.00 USD, the cart refused it. The store said: Invalid cart, please contact customer service.
  ok    cart      Waffle Duvet Cover: 199.00 USD in search and in the cart
  ok    cart      Waffle Sham Set: 69.00 USD in search and in the cart
  ok    sold-out  Throw Blanket (Cream / Throw): the cart refuses it, as search says

1 problem an agent would hit before checkout.
```
