---
repo: "osfv/BraveDebloater"
name: "BraveDebloater"
description: "Safety-first PowerShell debloater for Brave on Windows, macOS, and Linux. Uses enterprise policies, dry-run by default, with backups and restore."
readmeQualityOk: true
url: "https://github.com/osfv/BraveDebloater"
homepage: "https://bravedebloater.tersa.tech"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [85]
topics: ["brave", "brave-browser", "browser", "browser-hardening", "chromium", "debloater", "enterprise-policy", "open-source", "powershell", "privacy"]
stars: 210
forks: 5
openIssues: 9
closedIssues: 13
watchers: 0
contributors: 5
recentReleases: 7
createdAt: "2026-05-02T20:03:07Z"
lastCommitAt: "2026-12-01T12:00:28Z"
lastReleaseAt: "2026-10-23T21:07:57Z"
status: "thriving"
tags: ["needs_contributors", "release_machine"]
healthScore: 91
undervaluedScore: 33
maintainers: ["osfv", "usehoplite[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/24d1a746492aa5b68eb9f68c2f944f0364037bcda893da08e7584745ce057987/osfv/BraveDebloater"
discussionCount: 1
---

Turn off the parts of Brave Browser you do not use, and undo it whenever you want.

BraveDebloater is a free PowerShell script that switches off Brave extras such as Rewards, Wallet, VPN, Leo AI, News, and telemetry. It uses the official Brave and Chromium enterprise policies, so it does not patch Brave or install anything into it.

- **Preview first.** The script only shows what it would change. It leaves Brave's policies and profile files alone until you add `-Apply`.
- **Easy to undo.** Each apply run saves a backup, and one command restores it.
- **Nothing hidden.** Every policy it sets is listed in `brave://policy`.

  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

Prefer clicking to typing? Pick features and copy the matching command at [bravedebloater.tersa.tech](https://bravedebloater.tersa.tech).

> Not affiliated with or endorsed by Brave Software.

## Demo

The clip above is a 34-second cut. [Watch the full Linux demo (87 seconds, MP4)](https://github.com/osfv/BraveDebloater/blob/HEAD/assets/videos/bravedebloater-linux-demo.mp4): preview the cleanup, apply it, and undo it from a backup.
