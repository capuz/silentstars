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
lastCommitAt: "2027-01-01T22:37:39Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 94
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

## Glance Image Uploads

Sunrise uploads directly from the browser to the active region's public Glance
endpoint from the Keystone service catalog. Advertise a browser-reachable
HTTPS endpoint in each region. There is no upload proxy fallback. Image
downloads and other catalog operations are unaffected.

In `glance-api.conf`, list the exact browser-facing Sunrise origin in
`[cors] allowed_origin`; retain Horizon's origin if used. Verify that the
public ingress passes a `PUT` preflight with `Content-Type` and `X-Auth-Token`
and supports the intended file size and upload duration. The browser sends the
original file to `/v2/images/{id}/file`; Sunrise does not relay the bytes.
