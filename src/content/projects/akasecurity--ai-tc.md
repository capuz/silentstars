---
repo: "akasecurity/ai-tc"
name: "ai-tc"
description: "Guardrails for the agent harness. Regulated data stays on your machine, and every prompt and tool call is scanned before it runs."
readmeQualityOk: true
url: "https://github.com/akasecurity/ai-tc"
homepage: "https://akasecurity.github.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["agents", "ai", "claude", "claude-code", "claude-code-plugin", "harness-ai", "open-source"]
stars: 17
forks: 0
openIssues: 58
closedIssues: 79
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-07-10T20:28:54Z"
lastCommitAt: "2026-11-30T18:47:30Z"
lastReleaseAt: "2026-07-22T19:28:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 43
maintainers: ["suhailsalim", "claude", "pmontiel-git"]
openGraphImageUrl: "https://opengraph.githubassets.com/7fb87d6ead6606e1bf9c3e5169afa10974ee667b05e9edfbd30c4b87a026d806/akasecurity/ai-tc"
discussionCount: 0
---

**Secrets.** Vendor keys and tokens shaped like an AWS access key, plus private keys, connection strings and other infrastructure secrets.

**PCI.** Card numbers confirmed with a Luhn checksum, IBANs and bank routing numbers.

**PHI and PII.** Medical record numbers and ICD-10 codes; email addresses, SSNs and phone numbers.

**Risky commands.** `curl` piped into a shell, force pushes, `rm -rf` on home or shared paths, credential file reads.

[Built-in detections →](https://akasecurity.github.io/ai-tc-docs/rules/built-in/)

**Monitor.** Logged only. Most rules ship here.

**Warn.** A warning in the session; the content still goes through. Vendor-key secrets and risky commands start here on a new install.

**Redact.** The matched value is replaced before it reaches the model (tool inputs and outputs).

**Block.** The prompt or tool call is stopped, with a message explaining what fired.

**Exception.** One exact value let through, granted by hand from the `aka` CLI or the dashboard.
