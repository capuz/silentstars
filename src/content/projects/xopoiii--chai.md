---
repo: "XopoIII/chai"
name: "chai"
description: "Proxy, scoped DNS and an account-gate patch for AI CLIs, the Antigravity app and AI sites blocked by region: Antigravity (agy), Gemini, ChatGPT, Claude, Copilot, Grok. No VPN, TLS untouched. Прокси, DNS и патч для AI CLI, приложения Antigravity и сайтов, заблокированных по региону."
readmeQualityOk: true
url: "https://github.com/XopoIII/chai"
homepage: "https://xopoiii.github.io/chai/"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["antigravity", "antigravity-cli", "no-vpn", "proxy", "region-lock", "chatgpt", "claude", "dns", "copilot", "gemini"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-08T11:06:37Z"
lastCommitAt: "2026-12-26T10:28:06Z"
lastReleaseAt: "2026-12-09T00:15:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 51
maintainers: ["XopoIII", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1488344859/d149b90f-a1aa-454a-ab88-b2256aa73383"
discussionCount: 0
---

# ☕️ chai

**Antigravity patcher, scoped-DNS bypass and diagnostics for AI CLIs and AI websites.**

One binary: patch the Antigravity account gates, route blocked AI tools and sites, and name
the layer that failed. No VPN, no paid tiers; TLS stays end to end.

English · [Russian](https://github.com/XopoIII/chai/blob/HEAD/README.ru.md)

```sh
curl -fsSL https://github.com/XopoIII/chai/releases/latest/download/install.sh | sh
```

The installer puts `chai` on the PATH and runs `chai install` once, so the setup asks
its questions a single time: the background service, update checks, and one live request
that proves the path. `chai check` repeats that verdict whenever you want it:

```text
  chai 0.48.0
  ✓ models  34 available
  ✓ live    the proxied path works end to end
  · relay   45.91.138.24
```

If the verdict is not `works`, `chai doctor` names the layer that refused: relay, uplink,
DNS, service, client or account. It does not guess and it does not retry silently.

It is a terminal tool: the menu is a terminal menu, and `--plain` is what pipes and log
files receive. The first screen after an install is the verdict above, not a green light
without proof.
