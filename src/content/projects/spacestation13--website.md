---
repo: "spacestation13/website"
name: "website"
description: "The main website for the Space Station 13 community"
readmeQualityOk: true
url: "https://github.com/spacestation13/website"
homepage: "https://spacestation13.com"
language: "Vue"
languages: ["Vue"]
languagePcts: [83]
topics: ["vue", "ss13", "website", "videogame"]
stars: 57
forks: 16
openIssues: 0
closedIssues: 8
watchers: 4
contributors: 18
recentReleases: 0
createdAt: "2021-07-17T06:05:32Z"
lastCommitAt: "2026-12-13T19:22:06Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 79
undervaluedScore: 34
maintainers: ["ZeWaka", "Wirewraith"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/386852749/41c67b51-bb11-4db2-b407-130769ddfc76"
---

# Space Station 13

The official website for Space Station 13.

## Build Setup

```bash
# install dependencies
$ bun install

# serve with hot reload at localhost:3000
$ bun dev

# generate the static site in .output/public
$ bun run generate
```

This website is built with NuxtJS. For more information on how that works, check out the [documentation](https://nuxtjs.org).

## Production deployment

On pushes to `master`, GitHub Actions runs CI before generating the site and
uploading `.output/public` to the `spacestation13` Cloudflare Pages project.
Run **Deploy to Cloudflare Pages** from the Actions tab to redeploy `master`
manually with the same CI checks.

Set `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_PAGES_PROJECT` as GitHub Actions
variables. Set `CLOUDFLARE_API_TOKEN` as a secret in the GitHub `production`
environment. The Cloudflare token needs **Account → Cloudflare Pages → Edit**
for the account that owns the Direct Upload project. The Pages production
branch is `master`.
