---
repo: "Xzese/email-mcp-for-cloudflare-workers"
name: "email-mcp-for-cloudflare-workers"
description: "A Cloudflare Workers MCP server for Gmail, Outlook, iCloud, and custom IMAP/SMTP accounts."
readmeQualityOk: true
url: "https://github.com/Xzese/email-mcp-for-cloudflare-workers"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["cloudflare-workers", "email", "imap", "mcp", "model-context-protocol", "smtp", "typescript"]
stars: 5
forks: 12
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-19T16:37:43Z"
lastCommitAt: "2026-12-29T00:11:16Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 85
undervaluedScore: 59
maintainers: ["dependabot[bot]", "Xzese"]
openGraphImageUrl: "https://opengraph.githubassets.com/97b1c8d6ca15cf5c81ee0f32e58c1c2a760b287a65a38460ae5de7ff7c35332e/Xzese/email-mcp-for-cloudflare-workers"
---

# Email MCP Server for Cloudflare Workers

A container-free remote MCP server for Gmail, Outlook, iCloud, and custom IMAP/SMTP accounts.

The Worker connects directly to IMAP and SMTP using Cloudflare outbound TCP sockets. Mailbox credentials are AES-256-GCM encrypted before being stored in Workers KV.

## Table of contents

- [Public source, private deployments](#public-source-private-deployments)
- [Tools](#tools)
- [Local setup](#local-setup)
- [Cloudflare Access](#cloudflare-access)
- [Microsoft Entra app registration for Outlook](#microsoft-entra-app-registration-for-outlook)
- [Production secret and deployment](#production-secret-and-deployment)
- [Connect ChatGPT](#connect-chatgpt)
- [Cloudflare repository builds](#cloudflare-repository-builds)
- [Dependency updates](#dependency-updates)
- [Account settings](#account-settings)
- [Security](#security)

## Public source, private deployments

This repository publishes the server source under the MIT License. It does not provide a shared,
publicly accessible email service. Every operator deploys their own Worker, KV namespace, private R2 bucket,
Cloudflare Access application, Microsoft Entra application, and secrets.
