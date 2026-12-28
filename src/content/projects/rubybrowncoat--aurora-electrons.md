---
repo: "rubybrowncoat/Aurora-Electrons"
name: "Aurora-Electrons"
description: "Aurora electron companion application."
readmeQualityOk: true
url: "https://github.com/rubybrowncoat/Aurora-Electrons"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [84]
stars: 17
forks: 2
openIssues: 0
closedIssues: 5
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2020-04-17T18:34:27Z"
lastCommitAt: "2026-12-28T07:57:55Z"
lastReleaseAt: "2020-04-28T09:11:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 67
maintainers: ["rubybrowncoat"]
openGraphImageUrl: "https://opengraph.githubassets.com/f88174906c8a45d6341c7ecddff49adbd96822d9a586195e73dff6a2d339c635/rubybrowncoat/Aurora-Electrons"
discussionCount: 9
---

# Aurora Electrons

#### Build Setup

Requires Node 22.12 or newer (`.nvmrc` pins 24, so `nvm use 24` works) and [Bun](https://bun.com) as the package manager. The scripts still run on Node.

``` bash
# install dependencies
bun install

# serve app with hot reload
bun run dev

# build electron application for production
bun run build

# serve the renderer in a browser for testing, without Electron
bun run web

# lint all JS/Vue component files in `src/`
bun run lint

```

The app reads `AuroraDB.db` from the project root in development. A sample save lives in `fixtures/AuroraDB.zip` (`unzip fixtures/AuroraDB.zip`): a United Earth Federation campaign of this line, saved in 2102.

On Linux, the installed app reopens the most recent available save. On first launch, or if none of the recent saves are available, choose **Open a save…** on the Empires page. Launching the app again brings the open window to the front.
