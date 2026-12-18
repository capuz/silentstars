---
repo: "freakified/NeoInbox"
name: "NeoInbox"
description: "Google Inbox recreated as a Thunderbird extension!"
readmeQualityOk: true
url: "https://github.com/freakified/NeoInbox"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
stars: 11
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-10-19T11:17:01Z"
lastCommitAt: "2026-12-18T22:19:45Z"
lastReleaseAt: "2026-12-16T11:54:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 56
maintainers: ["tilden"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b9da004e2e62d8921941b4b8b955b7fc7d4219400378e5cf8b5f0359182d0cd/freakified/NeoInbox"
---

# NeoInbox

Recreating the classic Google™ Inbox experience as a fully local Thunderbird extension that works with any email account.

Website: [neoinbox.freakified.net](https://neoinbox.freakified.net)

Install: [addons.thunderbird.net](https://addons.thunderbird.net/en-US/thunderbird/addon/neoinbox/)

NeoInbox works with any email account, runs completely locally, and includes
all your favorite classic Google Inbox features like a unified mail stream,
bundling, trip detection, reminders, and more!

## Building

```sh
pnpm install
pnpm package   # builds neoinbox.xpi
pnpm dev       # rebuilds dist/ on change; load dist/manifest.json as a temporary add-on
pnpm harness   # runs the UI in a browser on a fake mailbox
pnpm test      # runs the automated tests! you love test-driven development don't you?
```

### Building from source (for add-on reviewers)

Built on macOS 27 with Node 26.8.2 and pnpm 12.4.2; any OS with those versions
should give the same output.

1. Install Node 26.8.2 from <https://nodejs.org> (or with a version manager such as `nvm install 26.8.2`).
2. Enable pnpm at the version pinned in `package.json`: `corepack enable`
3. From the source root:
