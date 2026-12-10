---
repo: "zernio-dev/zernio-php"
name: "zernio-php"
description: "Official PHP SDK for Zernio: posting, inbox, ads, analytics, SMS/WhatsApp/calls and conversions"
readmeQualityOk: true
url: "https://github.com/zernio-dev/zernio-php"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-02-03T16:15:37Z"
lastCommitAt: "2026-12-10T18:43:31Z"
lastReleaseAt: "2026-02-09T12:28:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 74
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6897dd44a463397a2a456768770391d66920e2e83945edded3d93a98abf47246/zernio-dev/zernio-php"
postedAt: "2026-12-09T17:23:28.094Z"
---

# Zernio

Marketing infrastructure for agents: posting, DMs and comments inbox, ads,
analytics, SMS/WhatsApp/calls and conversions, through one API and MCP.

API reference for Zernio. Authenticate with a Bearer API key, or with an
OAuth 2.1 access token when your app acts on another Zernio user's workspace
(see the OAuth Server operations and https://docs.zernio.com/oauth).
Base URL: https://zernio.com/api

Versioning and deprecation: all endpoints are versioned in the URL path
(current version: /v1). Breaking changes only ship in a new path version;
existing versions keep working. Deprecated operations are marked
'deprecated: true' in this spec and announced in the changelog
(https://zernio.com/changelog) before removal.

Errors: every 4xx/5xx response is application/json with a machine-readable
'code' and a human-readable 'error' message (see the ErrorResponse schema).

Gates that run before an operation: 402 'PAYMENT_REQUIRED' while the
account is paused, 402 'workspace_billing_required' on a write by an API
key or OAuth token in a workspace with no billing set up, and 403
'insufficient_permissions' when the key, OAuth grant or member may not do it.
