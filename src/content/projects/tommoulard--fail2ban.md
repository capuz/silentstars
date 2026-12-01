---
repo: "tomMoulard/fail2ban"
name: "fail2ban"
description: "Traefik plugin on fail2ban middleware"
readmeQualityOk: true
url: "https://github.com/tomMoulard/fail2ban"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["traefik", "traefik-plugin", "hackathon", "fail2ban"]
stars: 295
forks: 27
openIssues: 4
closedIssues: 71
watchers: 4
contributors: 13
recentReleases: 0
createdAt: "2020-10-21T12:44:36Z"
lastCommitAt: "2026-12-01T09:06:43Z"
lastReleaseAt: "2021-04-30T14:50:33Z"
status: "thriving"
tags: ["legacy_hero", "funded", "community_hub"]
healthScore: 94
undervaluedScore: 38
maintainers: ["dependabot[bot]", "tomMoulard", "dkhalizov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/306021510/31a9e9e0-88d2-4004-8994-e5a094df9bac"
fundingLinks: ["GITHUB:https://github.com/tomMoulard", "CUSTOM:https://www.paypal.me/tommoulard"]
discussionCount: 22
---

# Fail2ban plugin for traefik

This plugin is an implementation of a Fail2ban instance as a middleware
plugin for Traefik.

## Middleware

After installing the plugin, it can be configured through a Middleware, e.g.:

```yml
apiVersion: traefik.io/v1alpha1
kind: Middleware
metadata:
  name: fail2ban-test
spec:
  plugin:
    fail2ban:
      logLevel: DEBUG
      denylist:
        ip: 127.0.0.1
```

```yml
apiVersion: traefik.io/v1alpha1
kind: IngressRoute
metadata:
  name: simplecrd
  namespace: default
spec:
  entryPoints:
    - web
  routes:
  - match: Host(`fail2ban.localhost`)
    kind: Rule
    middlewares:
    - name: fail2ban-test
    services:
    ...
```

## Configuration

Please note that the allowlist and denylist functionality described below can
_only_ be used _concurrently_ with Fail2ban functionality (if you are looking
for a way to allowlist or denylist IPs without using any of the Fail2ban
logic, you might want to use a different plugin.)
