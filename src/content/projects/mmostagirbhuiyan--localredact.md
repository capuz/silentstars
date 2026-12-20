---
repo: "mmostagirbhuiyan/localredact"
name: "localredact"
description: "Browser-native document redaction. AI-powered PII detection. Zero uploads, zero backend."
readmeQualityOk: true
url: "https://github.com/mmostagirbhuiyan/localredact"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-10T21:49:11Z"
lastCommitAt: "2026-12-20T09:38:09Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 24
maintainers: ["mmostagirbhuiyan"]
openGraphImageUrl: "https://opengraph.githubassets.com/731aa1fb2e20e5e3d3c9733819cc4849ca2a7a91abc29c3ed96906cec7b30442/mmostagirbhuiyan/localredact"
---

# LocalRedact

**Edge AI document redaction. Entirely in your browser.**

Detect and redact PII from PDFs and text — names, SSNs, addresses, dates, phone numbers, emails — using a 4B parameter LLM running on your GPU via WebGPU. No uploads. No servers. Your document never leaves your device.

**Live at [redact.mmostagirbhuiyan.com](https://redact.mmostagirbhuiyan.com)**

## How It Works

1. **Drop** a PDF or paste text
2. **Detect** — regex runs instantly, then Qwen3-4B scans for names, orgs, locations, addresses
3. **Review** — accept or reject each detection with colored overlays on the actual PDF
4. **Redact** — black boxes destroy the original content (render-to-image, no text survives)
5. **Download** — clean PDF with hex-verified redaction
