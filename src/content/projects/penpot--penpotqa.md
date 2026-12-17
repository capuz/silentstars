---
repo: "penpot/penpotqa"
name: "penpotqa"
description: "QA Test for Penpot"
readmeQualityOk: true
url: "https://github.com/penpot/penpotqa"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [85]
stars: 15
forks: 7
openIssues: 0
closedIssues: 0
watchers: 9
contributors: 20
recentReleases: 0
createdAt: "2022-11-15T11:57:55Z"
lastCommitAt: "2026-12-17T10:22:47Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 62
maintainers: ["lugarbos", "estefafdez", "tdelatorre"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c07ecc76fefa34b5d0e9c1105a571b80cd69552e3ab25eecb96e7bab5dc22b2/penpot/penpotqa"
---

# penpotqa

QA Test for Penpot

Based on Playwright framework.

**1. Initial requirements and configuration.**

Prerequisites for local run:

- Ubuntu 24.04 OS
- Screen resolution 1920x1080
- Installed Node.js, the version in `.nvmrc` (`nvm use`)
- The _.env_ file added to the root of the project with the following env variables:
  - `LOGIN_PWD` (password set on the accounts that tests register)
  - `SSO_LOGIN_EMAIL` (SSO test email)
  - `SSO_LOGIN_PWD` (SSO test password)
  - `BASE_URL` (Penpot url - e.g. http://localhost:9001/ if deployed locally)
  - `GMAIL_NAME` (Gmail account name for Gmail API integration)
  - `GMAIL_DOMAIN` (Domain for the account to access Gmail API Integration)
  - `REFRESH_TOKEN` (Token for email access)
  - `CLIENT_ID` (for email access)
  - `CLIENT_SECRET` (for email access)
  - `STRIPE_SK` (for Stripe API access)
  - `ENTERPRISE_SSO_ISSUER_URL` (OpenID Connect test tenant issuer URL, for the Organization SSO enterprise tests)
  - `ENTERPRISE_SSO_CLIENT_ID` (client ID for the same test tenant)
  - `ENTERPRISE_SSO_CLIENT_SECRET` (client secret for the same test tenant)

**2. Gmail Integration.**
