---
repo: "Sanssssssssssssssss/ERP-agent"
name: "ERP-agent"
description: "A Windows workbench and native Python Pi harness for Odoo 19: approved business actions, state readback, traceable runs, and ERP-Bench evaluation."
readmeQualityOk: true
url: "https://github.com/Sanssssssssssssssss/ERP-agent"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["agent-harness", "ai-agent", "electron", "erp", "human-in-the-loop", "odoo", "python", "erp-bench"]
stars: 201
forks: 26
openIssues: 0
closedIssues: 0
watchers: 20
contributors: 1
recentReleases: 1
createdAt: "2026-09-03T06:37:21Z"
lastCommitAt: "2026-12-27T18:25:20Z"
lastReleaseAt: "2026-09-29T16:04:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 21
maintainers: ["Sanssssssssssssssss"]
openGraphImageUrl: "https://opengraph.githubassets.com/c941558f6a91d6ae5ad93ae11a0de875090b15f673fb43c3c9cd536bb9d47dfe/Sanssssssssssssssss/ERP-agent"
---

Check the order in Odoo after the agent acts.

  “Confirm S00012 if its untaxed amount is under 5,000 CNY.<br> Leave S00009 alone. No shipment or invoice.”

## From approval to verification

The approval shows **2,061.12 CNY** including tax. The limit applies to the **1,824 CNY** untaxed amount. S00012 was confirmed and S00009 stayed in draft. No goods shipped and no invoice was issued.

[Full window replay](https://github.com/Sanssssssssssssssss/ERP-agent/blob/HEAD/docs/media/workbench-replay.gif) · [Run notes (Chinese)](https://github.com/Sanssssssssssssssss/ERP-agent/blob/HEAD/docs/ui-integration-20261002.md)

Both clips show the desktop app’s Chinese interface in dark mode, replaying the approval and verification records from one Odoo test run offline.

**Sales · Purchasing · Inventory · Manufacturing · Invoicing · Payments · Refunds · Reconciliation**

## From a request to an ERP result

The execution desk keeps the goal, current action, approvals and evidence together, with chat alongside.
