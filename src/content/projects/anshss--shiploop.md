---
repo: "anshss/shiploop"
name: "shiploop"
description: "You like claude code? You like shipping products? You love shiploop! ❤️"
readmeQualityOk: true
url: "https://github.com/anshss/shiploop"
homepage: "https://shiploop.fun"
language: "Shell"
languages: ["Shell"]
languagePcts: [98]
stars: 11
forks: 0
openIssues: 2
closedIssues: 8
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-19T22:15:53Z"
lastCommitAt: "2026-12-17T11:27:58Z"
lastReleaseAt: "2026-07-26T04:35:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 53
maintainers: ["anshss"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1244016181/7e1e910d-3b8e-4305-88db-127e6e5ce359"
---

Shiploop is a harness for Claude Code that makes you build faster.  <br> 
Shiploop gives each task the right model, context, and execution path so Claude can ship more work with less wasted effort.

## Get Started

Install the plugin globally once. `/shiploop:setup` and the rest then appear in every session:

```
/plugin marketplace add anshss/shiploop
/plugin install shiploop@shiploop
```
or 
```
git clone https://github.com/anshss/shiploop.git ~/.claude/skills/shiploop &&
bash ~/.claude/skills/shiploop/install.sh
```

Then set it up on a project, once per project:

```bash
cd ~/code/your-project && claude   # then run: /shiploop:setup
```

Setup adapts to the folder. A single existing repo is wrapped in place: moved into a subfolder while remaining a separate Git repo, with history verified byte-for-byte and your cd path unchanged. A folder of repos or an empty folder gets a new scaffold; existing workspaces are upgraded component by component without changing your config.
