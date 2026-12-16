---
repo: "pscly/dsh-sub2api"
name: "dsh-sub2api"
description: "Sub2API gateway for DeepSeek Harness (DSH): email sign-in, automatic key and model sync, balance and recharge in one panel. Hosted or self-hosted."
originalDescription: "Sub2API gateway for DeepSeek Harness (DSH): email sign-in, automatic key and model sync, balance and recharge in one panel. Hosted or self-hosted."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/pscly/dsh-sub2api"
homepage: "https://www.npmjs.com/package/dsh-sub2api"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["deepseek-harness", "dsh", "dsh-plugin", "llm-gateway", "openai-compatible", "psapi", "sub2api", "token-usage", "context-window", "deepseek"]
stars: 23
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-13T12:58:56Z"
lastCommitAt: "2026-12-16T16:19:58Z"
lastReleaseAt: "2026-12-14T03:29:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 46
maintainers: ["pscly"]
openGraphImageUrl: "https://opengraph.githubassets.com/00ae4a535fc7bc37d3b603ed0c8082e8853c44d265b41f69b3ea7e14aceda839/pscly/dsh-sub2api"
---

# dsh-sub2api

Chinese · [English](https://github.com/pscly/dsh-sub2api/blob/HEAD/README.en.md) · [Changelog](https://github.com/pscly/dsh-sub2api/blob/HEAD/CHANGELOG.md) · [Issues](https://github.com/pscly/dsh-sub2api/issues)

Connect [sub2api](https://github.com/Wei-Shaw/sub2api) in DeepSeek Harness. After signing in, you can sync models and view balance, group rate multipliers, recent usage, and recharge progress in one place. It connects to the author-run [sub.svpai.net](https://sub.svpai.net) by default. Self-hosted sites are supported. If your site is New API, use [dsh-apis](https://github.com/pscly/dsh-api).

## Install or Upgrade

```sh
dsh plugin --profile web add dsh-sub2api@latest
```

Replace `web` with the profile you use daily. After installing or upgrading, **restart the DSH process for this profile**, then go to **Settings → dsh-sub2api** to check the version. These instructions apply to version 0.16.93 and later.
