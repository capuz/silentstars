---
repo: "lufox-digital/t3x-nr-vault"
name: "t3x-nr-vault"
description: "Secrets Vault for TYPO3 - Central, secure storage for API keys, credentials and other secrets with envelope encryption, access control, audit logging and a secure HTTP client."
readmeQualityOk: true
url: "https://github.com/lufox-digital/t3x-nr-vault"
language: "PHP"
languages: ["PHP"]
languagePcts: [92]
topics: ["typo3-extension"]
stars: 8
forks: 0
openIssues: 18
closedIssues: 57
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2025-12-28T09:41:02Z"
lastCommitAt: "2026-12-08T13:00:03Z"
lastReleaseAt: "2026-03-06T11:57:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 64
maintainers: ["CybotTM", "renovate[bot]", "netresearch-project-bot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1124082336/94bfdc1e-6993-466a-950e-3002b833d734"
discussionCount: 0
---

# Secrets Vault for TYPO3

*Enterprise-grade secret management without enterprise-grade complexity.*

## The Problem

Your TYPO3 site integrates with Stripe, SendGrid, Google Maps, and a dozen other services. **Where are those API keys right now?**

Probably in plain text in `LocalConfiguration.php`, unencrypted in a database field, or hardcoded somewhere accessible to every backend user.

If your database leaks, your secrets leak. If you need to rotate a compromised key, you're editing config files and redeploying.

## How Secrets Are Typically Stored

| Method | Security | Operational Reality |
|--------|----------|---------------------|
| **External Services** (HashiCorp Vault, AWS SM) | ⭐⭐⭐⭐⭐ | Infrastructure cost, network access, auth to service |
| **Environment Variables** | ⭐⭐⭐ | Deployment/host access required, restart to change, **no rotation UI, no audit trail** |
| **Files outside webroot** | ⭐⭐⭐ | Deployment/host access required, **hard to rotate, no management interface** |
| **nr-vault (encrypted DB)** | ⭐⭐⭐⭐ | Runtime manageable via TYPO3 backend, rotate anytime, full audit trail |
| **Plain text in config/DB** | ⭐ | ❌ No protection |
