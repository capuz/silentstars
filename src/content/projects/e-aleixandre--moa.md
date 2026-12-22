---
repo: "e-aleixandre/moa"
name: "moa"
description: "Self-hosted coding agent with web & mobile UI, persistent project owners, parallel sessions, live preview, and voice calls."
readmeQualityOk: true
url: "https://github.com/e-aleixandre/moa"
homepage: "https://letmoa.run"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [64, 27]
topics: ["agent", "ai-agent", "coding-agent", "coding-assistant", "developer-tools", "remote-development", "self-hosted", "anthropic", "claude", "gemini"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-05T16:51:16Z"
lastCommitAt: "2026-12-22T18:51:02Z"
lastReleaseAt: "2026-07-10T16:30:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 66
maintainers: []
openGraphImageUrl: "https://repository-images.githubusercontent.com/1173701124/655015a3-73cf-4457-b03e-16ba0b716c69"
---

Sessions live on the server where your code is; open them from a browser, your phone, or the native app.

Moa is an open-source, self-hosted AI coding agent with a web and mobile interface. It
works on the machine that already has your repositories, shell and toolchain, and keeps
running when you walk away — so you can follow, answer and redirect it from a desktop
browser or a phone.

```bash
curl -fsSL https://letmoa.run/install.sh | sh   # or: go install github.com/e-aleixandre/moa/cmd/moa@latest
moa --login anthropic && moa serve               # → http://127.0.0.1:8080
```

Prefer a binary? Grab one from [GitHub Releases](https://github.com/e-aleixandre/moa/releases/latest).
Full steps are in [Quick start](#quick-start).

  <img
    src="https://raw.githubusercontent.com/e-aleixandre/moa/HEAD/docs/assets/readme-desktop-live-preview.png"
    alt="Moa desktop web UI: project owners in the sidebar, a coding-agent conversation, and Live Preview of a local dev server with Inspect"
    width="1050"
  />
