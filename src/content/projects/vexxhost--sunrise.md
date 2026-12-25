---
repo: "vexxhost/sunrise"
name: "sunrise"
description: "OpenStack Dashboard"
readmeQualityOk: true
url: "https://github.com/vexxhost/sunrise"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 9
forks: 10
openIssues: 1
closedIssues: 3
watchers: 9
contributors: 16
recentReleases: 0
createdAt: "2023-09-21T18:31:55Z"
lastCommitAt: "2026-12-25T07:22:23Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 95
undervaluedScore: 76
maintainers: ["fitbeard", "renovate[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fca4d7c1ad8d9e68f7624d2229a8e3d7d491416873c595e825598ddb215a9cfe/vexxhost/sunrise"
postedAt: "2026-12-11T20:08:28.512Z"
---

# Sunrise

## Local Development

1. Create a client inside Keycloak which will be used for authenticating
   the user using Sunrise.

2. Copy `.env.dist` to `.env.local` and configure the local cloud and identity
   values. Never commit `.env.local`.

3. Start the development server:

   ```bash
   pnpm dev -p 9990
   ```

4. Navigate to the following URL. You will be redirected to login with Keycloak:

   [http://localhost:9990](http://localhost:9990)

## Nova Console Integration

Sunrise runs the noVNC client in the browser and connects directly to
`nova-novncproxy`. The browser therefore sends the Sunrise dashboard hostname
as the WebSocket origin. Add every public Sunrise hostname to Nova's
[`[console] allowed_origins`](https://docs.openstack.org/nova/latest/configuration/config.html#console.allowed_origins)
list in each region:

```ini
[console]
allowed_origins = sunrise.example.com
```
