---
repo: "mahdi-salmanzade/MultiCodex"
name: "MultiCodex"
description: "Run multiple isolated Codex desktop accounts on one Mac. Local profiles, colored icons, and simple sync after official app updates."
readmeQualityOk: true
url: "https://github.com/mahdi-salmanzade/MultiCodex"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [68, 32]
topics: ["bash", "cli", "codex", "local-first", "macos", "multi-account"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-15T21:40:56Z"
lastCommitAt: "2026-12-17T10:18:59Z"
lastReleaseAt: "2026-09-15T21:48:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 27
maintainers: ["mahdi-salmanzade"]
openGraphImageUrl: "https://opengraph.githubassets.com/45dba223d49b2354d3f4e1cb152b35ab821fda18ca8fe3d4bab7eb6be54dd16a/mahdi-salmanzade/MultiCodex"
---

# MultiCodex

**Run several Codex accounts side by side on one Mac.** Each account gets its own app, name, colored icon, and sign-in.

## Quick start

You need a Mac that runs the official Codex desktop app, and Git (`xcode-select --install`).

**1. Install MultiCodex**

```sh
git clone https://github.com/mahdi-salmanzade/MultiCodex.git ~/MultiCodex
echo 'export PATH="$HOME/MultiCodex/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

Keep the folder: the command runs from it.

**2. Install Codex** (skip this if you already have it)

```sh
multicodex install
```

**3. Create a profile for each account and open them**

```sh
multicodex create work
multicodex create personal
multicodex launch --all
```

Sign in once in each window. After that, open `Codex work` and `Codex personal` from the Dock, Spotlight, or Finder like any other app.

## After a Codex update

Update the official app, quit your profiles, then:

```sh
multicodex sync
```

Accounts, chats, and settings are kept.
