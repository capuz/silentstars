---
repo: "presidio-v/presidio-hardened-x402"
name: "presidio-hardened-x402"
description: "Security middleware for x402 agentic payments — PII redaction, spending policy, and replay detection before blockchain commit"
readmeQualityOk: true
url: "https://github.com/presidio-v/presidio-hardened-x402"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agentic-payments", "hardening", "pii-detection", "privacy", "security-engineering", "x402"]
stars: 16
forks: 0
openIssues: 4
closedIssues: 21
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-03-31T22:39:46Z"
lastCommitAt: "2026-12-13T18:12:02Z"
lastReleaseAt: "2026-07-27T08:47:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 50
maintainers: ["vstantch", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3d74f3445f5c840299ff837abf09b056bd13be6aeea282d75b4dcdb5e663c8e/presidio-v/presidio-hardened-x402"
---

# presidio-hardened-x402

> v0.16.0 — x402 v1 and v2 payment offers are read where the specification puts them (the v2 `PAYMENT-REQUIRED` header, the v1 JSON body) and paid under the matching header; spec amounts are atomic units and unknown assets are refused. The LangChain and CrewAI adapters bind model requests to approved destinations. **Breaking:** an adapter needs a bound (`allowed_origins=`, `client=` or a spending limit), and a client that screens locally in regex mode refuses entities regex cannot detect (`PERSON`, `LOCATION`, ...). See CHANGELOG.
>
> v0.15.1 — security patch: payment offers are bound to the requested URL, SLO caps bind the signed amount (`max_amount_usd=`), malformed offer fields fail closed, and the offer's token contract (`asset`) is checked before an offer is priced as USDC and is part of the replay fingerprint. See CHANGELOG.
>
> v0.14.2 — security patch: an email address that directly follows another through a local-part character (`a@b.cc+victim@example.com`) passed `PIIFilter` unredacted in 0.14.1 (GHSA-9pcv-26m2-4ch8, medium). An explicit scanner now returns exactly the original pattern's matches in linear time.
