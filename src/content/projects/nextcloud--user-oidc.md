---
repo: "nextcloud/user_oidc"
name: "user_oidc"
description: "OIDC connect user backend for Nextcloud"
readmeQualityOk: true
url: "https://github.com/nextcloud/user_oidc"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [55, 41]
topics: ["hacktoberfest", "nextcloud", "openid-connect"]
stars: 194
forks: 75
openIssues: 115
closedIssues: 201
watchers: 8
contributors: 296
recentReleases: 1
createdAt: "2020-04-27T08:45:24Z"
lastCommitAt: "2026-12-16T14:45:24Z"
lastReleaseAt: "2026-11-03T09:44:13Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 92
undervaluedScore: 42
maintainers: ["dependabot[bot]", "github-actions[bot]", "nextcloud-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c4696eba59c2e6414bcaa112a9e05d6b13adc62d76d3372d834207ac9dd738a/nextcloud/user_oidc"
---

# user_oidc

OpenID Connect user backend for Nextcloud

## General usage
See [Nextcloud and OpenID-Connect](https://web.archive.org/web/20240412121655/https://www.schiessle.org/articles/2023/07/04/nextcloud-and-openid-connect/)
for a proper jumpstart.

---

## `user_oidc.httpclient.allowselfsigned`

```php
'user_oidc' => [
    'httpclient.allowselfsigned' => true,
]
```

This configuration allows Nextcloud to **trust self-signed SSL certificates** when making HTTP requests through the internal HTTP client.
It is especially useful when your OAuth2 or OIDC provider is hosted locally or uses a self-signed certificate not recognized by public CAs.

* **true**: Disables SSL certificate verification (adds the `verify => false` option to the actual HTTP client)
* **false** (default): SSL verification remains enabled and strict

> ⚠️ Use with caution in production environments, as disabling certificate verification can introduce security risks.

---

## `user_oidc.httpclient.allowlocal`

```php
'user_oidc' => [
    'httpclient.allowlocal' => true,
]
```
