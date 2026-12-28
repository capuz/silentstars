---
repo: "Steelman-Labs/dexter"
name: "dexter"
description: "Steelman Labs Dexter-1: a visual-language-action model for computer use"
readmeQualityOk: true
url: "https://github.com/Steelman-Labs/dexter"
homepage: "https://steelmanlabs.com"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["agents", "gui", "vla-model"]
stars: 344
forks: 40
openIssues: 6
closedIssues: 5
watchers: 2
contributors: 12
recentReleases: 5
createdAt: "2026-12-10T18:44:38Z"
lastCommitAt: "2026-12-28T13:50:49Z"
lastReleaseAt: "2026-12-27T18:09:23Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 84
undervaluedScore: 28
maintainers: ["btseytlin", "doqhu", "bettercallcaleb"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab7618cbccbf6c55d6043b0a8d9a66bbd8f053e1de4373e9d7bbf61df8a68320/Steelman-Labs/dexter"
---

# Dexter-1

Dexter-1 is a 0.8B vision-language-action model for computer use.

You can prompt it to perform simple mouse actions in any graphical user interface: moving the cursor, left and right click, double click, drag-and-drop and scroll. It requires a client to send a stream of frames and mouse states, and a server to produce model predictions. 

The weights are on Hugging Face at [SteelmanLabs/Dexter-1-0.8B](https://huggingface.co/SteelmanLabs/Dexter-1-0.8B).

Read the release post for details: [Dexter-1 0.8B](https://steelmanlabs.com/blog/dexter-1-08b).

## Quick start

Tell your agent:
```
Please install Steelman-Labs/dexter, I want to try it
```

## Installing the MCP and client

The plugin runs on macOS, Windows and Linux. Install `dexter` on a Mac or Linux and `dexter-windows` on Windows. Install only one of them on a machine, because both register an MCP server named `dexter`.

#### Claude Code

```
claude plugin marketplace add Steelman-Labs/dexter
claude plugin install dexter@dexter
```

On Windows, install `dexter-windows@dexter` instead. Then restart Claude Code.

#### Codex

```
codex plugin marketplace add Steelman-Labs/dexter
codex plugin add dexter@dexter
```
