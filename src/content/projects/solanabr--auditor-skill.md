---
repo: "solanabr/auditor-skill"
name: "auditor-skill"
description: "Claude Code / agentic security skill for Solana programs and software. Full audit-firm lifecycle, executable PoC + fix-patch delivery, a Rust pre-scanner + cross-audit memory, 1,346 checks across 20 checklists, and 131 real-world attack vectors."
readmeQualityOk: true
url: "https://github.com/solanabr/auditor-skill"
homepage: "https://auditor-attest.vercel.app/"
language: "Shell"
languages: ["Shell", "Rust"]
languagePcts: [77, 23]
topics: ["anchor-lang", "audit-skill", "claude-skills", "defi-security", "pinnochio", "security-audit", "solana-program", "static-analysis", "vulnerability-scanner", "web3-audit-reports"]
stars: 70
forks: 16
openIssues: 0
closedIssues: 58
watchers: 0
contributors: 5
recentReleases: 6
createdAt: "2026-05-11T14:20:37Z"
lastCommitAt: "2026-12-24T12:33:34Z"
lastReleaseAt: "2026-12-24T04:01:19Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 48
maintainers: ["frcd10", "kauenet", "nisargpatel7042lva"]
openGraphImageUrl: "https://opengraph.githubassets.com/18a2d0e7a2fcb55becba3ffc8dc26f5b0af337f2dbe9bc0d10dab5330be58c70/solanabr/auditor-skill"
---

# auditor-skill

An open-source AI security audit skill for Solana programs and the code around them.

auditor-skill is a Claude Code plugin, and a folder of skill files that any LLM agent can follow. It reads your code file by file, checks 1,485 items across 20 security domains, tests against 145 real-world attack vectors, and produces a structured report with a severity from 1 to 10 for every finding. A confirmed High or Critical finding can get a runnable exploit, and a fix proven to stop it.

It covers the on-chain programs (Anchor, native and Pinocchio) and the rest of the stack: TypeScript and Rust services, web frontends, Python, Go, Java, Ruby and PHP code, CI workflows, infrastructure and AI agent components. It is not a SaaS product: you install it for your agent, outside any repository you audit, or send its files to an LLM API.

**What's inside:** 20 checklists · 1,485 verification items · 145 known attack vectors · executable PoCs + fix patches.
