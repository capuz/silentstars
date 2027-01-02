---
repo: "petritbahtiri123/LeakGuard"
name: "LeakGuard"
description: "Local-only Chrome extension that detects and redacts secrets before prompts are sent to AI chat tools."
readmeQualityOk: true
url: "https://github.com/petritbahtiri123/LeakGuard"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
topics: ["ai", "browser-extension", "chatgpt", "chrome-extension", "dlp", "infosec", "privacy", "redaction", "security"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-18T16:23:08Z"
lastCommitAt: "2027-01-02T10:43:17Z"
lastReleaseAt: "2026-06-25T21:03:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 79
undervaluedScore: 27
maintainers: ["petritbahtiri123", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5751baf02d95d71c5963465a1352699a29b4a925176083b54947b8e56618c430/petritbahtiri123/LeakGuard"
fundingLinks: ["KO_FI:https://ko-fi.com/petritbahtiri", "CUSTOM:https://ko-fi.com/petritbahtiri"]
---

# LeakGuard

LeakGuard is a local-first browser privacy guard that reduces accidental AI prompt leaks.

The public product name is LeakGuard.

It watches supported composers for typed or pasted content, detects likely secrets, email addresses, and sensitive public IPv4 data before submission, and lets you choose `Redact` or `Allow once`.

LeakGuard does not use a backend service, cloud processing, telemetry, or remote model calls. It is designed for practical risk reduction, not perfect privacy or full enterprise DLP.

> Local-only. No backend. No telemetry. Secure reveal stays inside extension-owned UI.

## Drawerrr jury evaluation

For browser-free synthetic text evaluation, see [the jury guide](https://github.com/petritbahtiri123/LeakGuard/blob/HEAD/docs/JURY_EVALUATION.md). The Node.js adapter reuses LeakGuard's existing deterministic text engine. It is not a standalone DLP product; browser composer behavior, attachment processing and OCR require separate browser tests. The guide documents the public diagnostic results and limitations; no official jury result or universal detection coverage is claimed.
