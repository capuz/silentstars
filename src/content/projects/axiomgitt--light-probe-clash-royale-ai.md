---
repo: "axiomgitt/Light-Probe-Clash-Royale-AI"
name: "Light-Probe-Clash-Royale-AI"
description: "An AI that plays Clash Royale by itself on MuMu. It reads the battle live from memory (read-only), picks its moves with a neural network and plays with ADB taps. Install a model in one click and watch it play."
readmeQualityOk: true
url: "https://github.com/axiomgitt/Light-Probe-Clash-Royale-AI"
homepage: "https://discord.gg/8kTpkyAA3n"
language: "Python"
languages: ["Python"]
languagePcts: [68]
topics: ["clash-royale", "imitation-learning", "memory-reader", "ppo", "ppo-agent", "ppo-pytorch", "pytorch", "reinforcement-learning"]
stars: 16
forks: 2
openIssues: 0
closedIssues: 7
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-07T14:05:14Z"
lastCommitAt: "2026-12-27T18:24:17Z"
lastReleaseAt: "2026-12-27T17:37:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 57
maintainers: ["axiomgitt", "ofthevalley"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a376fc44aac23cfb85783aa4c7bf4a90e01a4e33e61dcaed06ba47e0b4739ab/axiomgitt/Light-Probe-Clash-Royale-AI"
---

# Light AI

An AI that plays Clash Royale and Null's Royale on the MuMu Player emulator (Windows).

**Discord:** https://discord.gg/cQN77Ngv7 · **Free weights:** https://huggingface.co/axiomgitt/clash-royale-graveyard-ai

> **Educational and research use only.** Do not use it on Ladder or in online matchmaking. Use it in Training Camp,
> in Friendly Battles with people who agreed, or on a private test server. Light AI does not check the kind of battle
> for you. Bots are against the game's rules and can get an account banned.

## Install

1. Install **Python 3.12 (64-bit)** and tick *Add python.exe to PATH*. Newer versions do not work with torch 2.5.1.
2. Download this repository and put the `Light_probev1` folder somewhere **outside OneDrive** (it needs about 2 GB), then run `install.bat` once.
   It must end with *Installation complete*.
3. Install **MuMu Player 12** and open Clash Royale in it. Set the screen to **900x2000**, **1080x2400** or **720x1600**.
4. Get a model: open **Models & Bridges** and click **Install** (see below).
5. Start `LightAI.exe`, click **Check MuMu**, then **PLAY**.
