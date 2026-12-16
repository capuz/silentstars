---
repo: "pulssart/pinfield"
name: "pinfield"
description: "Pinfield: an interactive canvas of your saved X and Threads posts. Drag, zoom, sort, stack by theme."
readmeQualityOk: true
url: "https://github.com/pulssart/pinfield"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [80]
stars: 6
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-15T14:00:25Z"
lastCommitAt: "2026-12-16T16:42:17Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 26
maintainers: ["cursoragent", "pulssart"]
openGraphImageUrl: "https://opengraph.githubassets.com/250aa0fd7b5a51dae61cc081be0d2a7ef0d9224b29ee61c9d42e00ea2a3b46a2/pulssart/pinfield"
---

# Pinfield

Pinfield is a local reference board for macOS. It brings together saved posts and likes from X and Threads, plus the videos in your YouTube **Liked videos** list.

## Set up on your Mac

You need Google Chrome, Node.js 22 with npm, Python 3.11 or later with Pillow, curl, and FFmpeg with `ffprobe`. Run the following commands in the Pinfield project folder.

1. Install the project and its browser dependency.

   ```bash
   npm ci
   npm ci --prefix scripts/refresh --ignore-scripts
   ```

2. Open Pinfield’s dedicated Chrome window.

   ```bash
   npm run -s connect
   ```

   Sign in to X, Threads and YouTube yourself. Check the accounts and the lists you want to import, then quit that Chrome instance with **⌘ Q**. Keep passwords, verification codes and cookies private.

3. Import your lists and start the local server.

   ```bash
   npm run -s sync
   npm run dev
   ```

   Open [Pinfield on this Mac](http://127.0.0.1:4173/). Keep the server running while you browse. Stop it with **Ctrl C**. To reopen the board later, run `npm run dev` again.
