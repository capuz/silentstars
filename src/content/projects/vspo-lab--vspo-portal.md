---
repo: "vspo-lab/vspo-portal"
name: "vspo-portal"
description: "WIP Spodule"
originalDescription: "WIP すぽじゅーる"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/vspo-lab/vspo-portal"
homepage: "https://www.vspo-schedule.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 24
forks: 5
openIssues: 14
closedIssues: 108
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2023-08-15T15:14:27Z"
lastCommitAt: "2026-12-31T11:25:06Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 89
undervaluedScore: 41
maintainers: ["sugar-cat7", "renovate[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/e19434f683aae97ded038876494dcff11032e9bd0f0b60a1c320839ad4332fca/vspo-lab/vspo-portal"
discussionCount: 0
---

# VSPO Portal

[Spodule](https://www.vspo-schedule.com/schedule/all) lists VSPO streams and clips.
The [Bot Dashboard](https://github.com/vspo-lab/vspo-portal/blob/HEAD/service/bot-dashboard) manages Discord notifications.

## Local development

Review [mise.toml](https://github.com/vspo-lab/vspo-portal/blob/HEAD/mise.toml), then install the pinned Node.js 26 and pnpm 12
toolchain. Run these commands from the repository root.

```sh
mise trust
mise install
pnpm install --frozen-lockfile
pnpm build
```

Start either app with sample data. No API token, Discord login or additional
checkout is needed. In separate terminals, run the following commands.

```sh
ENV=local pnpm dev:vspo-schedule-web
```

Open [the schedule](http://localhost:4000/schedule/all).

```sh
DEV_MOCK_AUTH=true DISCORD_CLIENT_ID=demo DISCORD_BOT_CLIENT_ID=demo \
DISCORD_REDIRECT_URI=http://localhost:4321/auth/callback \
pnpm --filter bot-dashboard dev
```

Open [the dashboard](http://localhost:4321/dashboard). Restart the process to
reset local changes. Use mock authentication only in development.

## Checks

```sh
./scripts/post-edit-check.sh
pnpm test
```
