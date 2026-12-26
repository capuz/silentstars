---
repo: "haavarstein/intune-dashboard"
name: "intune-dashboard"
description: "A clean, client-side dashboard for visualizing Microsoft Intune data exports."
readmeQualityOk: true
url: "https://github.com/haavarstein/intune-dashboard"
homepage: "https://haavarstein.github.io/intune-dashboard/"
language: "HTML"
languages: ["HTML"]
languagePcts: [87]
topics: ["dashboard", "endpoint-management", "intune", "microsoft-graph", "msal", "msp"]
stars: 82
forks: 13
openIssues: 2
closedIssues: 9
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-05-12T22:27:50Z"
lastCommitAt: "2026-12-26T12:01:05Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 26
maintainers: ["trohav", "haavarstein"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c7dc39c199c7cef364ea1b377a8ef1f7c77dbf31fc96ee5025fc1bad60dbaf0/haavarstein/intune-dashboard"
---

# THE Intune Dashboard

Client-side Microsoft Intune / Entra ops dashboard for MSPs and admins. Runs in the browser only — no backend. Sign in with Microsoft Graph (MSAL); optional Claude/OpenRouter or xAI Grok for log and error analysis.

🔗 **Live:** [haavarstein.github.io/intune-dashboard](https://haavarstein.github.io/intune-dashboard/)  
🔒 **Security:** [SECURITY.md](https://github.com/haavarstein/intune-dashboard/blob/HEAD/SECURITY.md)  
📘 **Full feature reference:** [docs/FEATURES.md](https://github.com/haavarstein/intune-dashboard/blob/HEAD/docs/FEATURES.md) (detailed tabs, endpoints, edge cases)

---

## What you get

| Tab | Purpose |
|-----|---------|
| **Local** | Visualize uninstall registry from CSV or Intune Collect diagnostics `.reg` files |
| **Intune** | Live tenant: 22 sub-tabs (apps, hardware, MAA, Autopilot, BitLocker, Secure Boot, posture, Defender views, metering, …) |
| **Analyze** | Drop IME / AgentExecutor / MSI logs → AI triage (optional API key) |
| **Settings** | MSP customer list, approvers, metering script IDs, Claude/OpenRouter or xAI Grok key |
