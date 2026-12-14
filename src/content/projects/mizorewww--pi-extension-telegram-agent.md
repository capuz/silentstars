---
repo: "mizorewww/pi-extension-telegram-agent"
name: "pi-extension-telegram-agent"
description: "Pi coding agent as a pet in Telegram groups"
originalDescription: "pi coding agent 用于 telegram 群宠"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/mizorewww/pi-extension-telegram-agent"
homepage: "https://mizorewww.github.io/pi-extension-telegram-agent/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
stars: 24
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 9
createdAt: "2026-08-07T08:50:50Z"
lastCommitAt: "2026-12-14T09:39:38Z"
lastReleaseAt: "2026-11-05T13:48:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 47
maintainers: ["mizorewww", "kongtou20070406"]
openGraphImageUrl: "https://opengraph.githubassets.com/688613aae57e5f9b8b62587b1cfbe2f1b08fbb7433bbf938b91f6bb7566c5d31/mizorewww/pi-extension-telegram-agent"
fundingLinks: ["GITHUB:https://github.com/mizorewww", "BUY_ME_A_COFFEE:https://buymeacoffee.com/mizorewww"]
---

# Pi Telegram Agent

To run the one-line installer on a Linux server:

```bash
curl -fsSL https://github.com/mizorewww/pi-extension-telegram-agent/releases/latest/download/install.sh -o /tmp/pi-telegram-agent-install.sh && sudo bash /tmp/pi-telegram-agent-install.sh
```

The script downloads the official release package, verifies its SHA256, installs a standalone Node.js 24, creates a service user, and walks you through the Telegram, model, persona, and tool configuration. Each step shows the current stage, elapsed time, and ETA; interactive stages advance with your input.

```text
[1/7] Download and verify program and Node 24 · 8s elapsed · ETA about 52s
[2/7] Set up standalone account and directories · took 3s · done
[3/7] Install version file · took 1s · done
[4/7] Configuring app · ETA depends on input progress
```

## Prepare this information

The server environment must be **Linux x86_64, systemd, and sudo privileges**. The installer uses `curl`, `tar`, and `xz`. When the workspace is enabled, the host uses the Docker CLI, `dockerd-rootless.sh`, `rootlesskit`, `slirp4netns`, `newuidmap`, and `newgidmap`. Video recognition uses FFmpeg on the host.
