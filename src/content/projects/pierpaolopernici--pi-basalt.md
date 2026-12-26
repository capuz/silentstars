---
repo: "PierpaoloPernici/pi-basalt"
name: "pi-basalt"
description: "Pi. Powered by Basalt."
readmeQualityOk: true
url: "https://github.com/PierpaoloPernici/pi-basalt"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-25T09:19:46Z"
lastCommitAt: "2026-12-26T12:02:45Z"
lastReleaseAt: "2026-12-26T12:02:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 32
maintainers: ["PierpaoloPernici"]
openGraphImageUrl: "https://opengraph.githubassets.com/c4e8a51400fce3e3414371828c79b79941449db84b01e16235001dc864beb34f/PierpaoloPernici/pi-basalt"
---

A **Pi** coding agent extension that discovers, registers, and dynamically updates models served by one or more **Basalt** servers (local or remote with API key), eliminating manual edits to `models.json`.

At startup, pi-basalt queries all enabled servers in parallel and waits for discovery to finish. It registers models from each server that responds successfully. A slow server can delay startup until its discovery timeout expires (`timeoutMs`, 5000 ms by default).

---

## Installation & Updates

Install from npm (recommended — listed on [pi.dev/packages](https://pi.dev/packages/pi-basalt)):

```bash
pi install npm:pi-basalt
```

Or install directly from GitHub:

```bash
pi install git:github.com/PierpaoloPernici/pi-basalt
```

Pass `-l` / `--local` to install into the current project's `.pi/settings.json` instead of your global `~/.pi/agent/settings.json`.

Read the [changelog](https://github.com/PierpaoloPernici/pi-basalt/blob/HEAD/CHANGELOG.md) for release notes. After an update, Pi shows new entries under **Extension Updates** on the next fresh launch. The first launch records the installed version silently.
