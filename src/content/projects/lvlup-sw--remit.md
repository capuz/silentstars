---
repo: "lvlup-sw/remit"
name: "remit"
description: "A CLI for design intent verification, so you know whether the implementation delivers the behavior you planned."
readmeQualityOk: true
url: "https://github.com/lvlup-sw/remit"
homepage: "https://remit.lvlup.software"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["agent-harness", "cli", "coding-agents", "design-verification", "requirements-traceability", "software-verification"]
stars: 19
forks: 0
openIssues: 31
closedIssues: 926
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-01-05T05:08:38Z"
lastCommitAt: "2026-12-03T02:59:16Z"
lastReleaseAt: "2026-03-07T07:49:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 61
maintainers: ["rsalus", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a7006b51725e945bb24f0d5965ae0b50eb122073619ed708aa7e40089cd5fe1/lvlup-sw/remit"
---

# Verify an agent's work against the design you planned

Remit verifies **semantic design intent** by checking whether an implementation delivers the behavior you planned. Its receipt ties each finding to a requirement and the evidence from the Git revision under review.

[Read the Remit docs](https://remit.lvlup.software/docs/)

## What is design verification?

We define design verification as determining whether a specific implementation satisfies the observable requirements of an approved design. The design specifies what must be true under given conditions. Each verdict applies to the revision and conditions covered by the evidence.

## How does Remit check the work?

Remit stores the tasks and approved checks in a local artifact called a **capsule**. The agent uses it to guide the work, and Remit uses it to verify the result.

| Step | What happens |
| --- | --- |
| **Prepare** | Pin requirements and checks in a capsule. |
| **Execute** | Your agent implements the tasks and returns evidence. |
| **Settle** | Check the revision against the capsule and record a receipt. |
