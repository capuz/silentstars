---
repo: "geekpascal/spinui-web"
name: "spinui-web"
description: "The open-source coding agent for your terminal and your browser. Describe what you want. SpinUI plans it, writes the code, runs it and shows you the result. Use Claude, GPT, Gemini, DeepSeek or Kimi, or a free model running on your own computer."
readmeQualityOk: true
url: "https://github.com/geekpascal/spinui-web"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [68, 21]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-08-09T15:14:37Z"
lastCommitAt: "2026-12-06T12:23:04Z"
lastReleaseAt: "2026-11-30T18:30:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 53
maintainers: ["geekpascal"]
openGraphImageUrl: "https://opengraph.githubassets.com/6b4de94fa974e3038a3505cef0fe0f0db890c14d21659506f23c2a26fa2feb2d/geekpascal/spinui-web"
---

A coding agent with a full IDE in your browser and a terminal UI, in one program.<br>
  It plans with diagrams and live mockups, builds, checks its work in a real browser,<br>
  and runs agents side by side. Use any model, even a free one on your computer.

## Install

```bash
curl -fsSL https://raw.githubusercontent.com/geekpascal/spinui-web/main/install.sh | sh
```

```powershell
irm https://raw.githubusercontent.com/geekpascal/spinui-web/main/install.ps1 | iex
```

Each line downloads one program, checks it against the release's SHA-256 and puts it on your `PATH`. You don't need Go, Node or Docker. Then:

```bash
spinui setup      # add an API key, or pick a local model
spinui            # chat with the agent about the folder you're in
spinui open .     # or work on it in the browser IDE
```

- **Where it goes:** `~/.local/bin` on macOS and Linux (set `PREFIX` to change it), and `%LOCALAPPDATA%\Programs\SpinUI` on Windows, added to your `PATH` without admin rights (set `SPINUI_INSTALL_DIR` to change it).
- **No release for your platform?** `install.sh` builds from source, which needs Go and git. Or run `make install` in a checkout.
