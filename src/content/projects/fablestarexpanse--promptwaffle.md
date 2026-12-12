---
repo: "Fablestarexpanse/PromptWaffle"
name: "PromptWaffle"
description: "A visual AI prompt-building toolkit for creating, organizing, and refining structured image generation prompts."
readmeQualityOk: true
url: "https://github.com/Fablestarexpanse/PromptWaffle"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
stars: 13
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2025-06-27T01:18:04Z"
lastCommitAt: "2026-12-12T18:51:14Z"
lastReleaseAt: "2026-12-11T18:28:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 67
maintainers: ["Fablestarexpanse"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c8e5bd69fd1756c6532b608b562e01d6a9f85c8a11970e52cbf99a96d0e9c20/Fablestarexpanse/PromptWaffle"
discussionCount: 1
---

# PromptWaffle

**Break it. Remix it. Generate better.**

PromptWaffle is a Windows desktop app for building AI image prompts out of reusable pieces. Keep short pieces of prompt text as **snippets**, put them on a **board** as cards, and the cards make the **prompt** you copy or send to ComfyUI.

## Install

There is no installer for 2.x yet; it runs from source. Install [Rust](https://rustup.rs) and [Git](https://git-scm.com), clone this repository, and double-click `launch.bat`. The first run builds the app. `update.bat` pulls the latest source and rebuilds. PromptWaffle has no updater: it never looks for a new version or installs one by itself.

Your data lives in `%APPDATA%\promptwaffle\data\prompt-waffle`, the same folder 1.x used, so an existing library carries over.

## How it works

1. Click **+** in the library to write a snippet. It lands on the board as a card.
2. Arrange the cards. Their numbers are the order of the prompt.
3. Snap two cards together to make them one phrase; **Merge** on the joint makes them one snippet.
4. Click **Copy**, or **Generate** to send the prompt to ComfyUI.

The app opens with a short tour that points at each part of the window.
