---
repo: "dhpwd/cloud-box"
name: "cloud-box"
description: "Build scripts for a persistent Linux box that runs coding agents in tmux – Tailscale, mosh, 1Password, Playwright"
readmeQualityOk: true
url: "https://github.com/dhpwd/cloud-box"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-08T21:01:27Z"
lastCommitAt: "2026-12-08T13:45:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 31
maintainers: ["dhpwd"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0c2dc6181556a19e0b3317cc62122e50e8ee7735d9fc32415359be5560d17fe/dhpwd/cloud-box"
---

# Cloud box

The scripts I run to set up a cloud box for someone, and the do-it-yourself route for anyone who wants to build their own. Run on a fresh Debian 13 server with the inputs file filled in and no script edited, they produce a box whose Claude Code sessions you start and continue from the Claude desktop and phone apps through Remote Control. Your repos or Obsidian vaults, your Claude Code config and the key-based connectors you choose are on it, the agents run as an account without admin rights, and nothing on the box is open to the internet except through Tailscale.

The owner never needs a terminal once the box is built. The why behind the setup is in the blog post: [Running AI agents on a €30 Linux box](https://danhopwood.com/posts/running-ai-agents-on-a-30-euro-linux-box).

## Notices

> **27/10/2026:** Tailscale v1.104.4 fixes the Tailscale SSH root-escalation bug (Tailworm). If you built a box before then, update Tailscale and follow [issue #1](https://github.com/dhpwd/cloud-box/issues/1) to check Tailscale SSH is back on.
