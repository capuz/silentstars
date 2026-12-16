---
repo: "SaikoroAsh/Bash42"
name: "Bash42"
description: "Bash library for 42 projects"
readmeQualityOk: true
url: "https://github.com/SaikoroAsh/Bash42"
language: "Shell"
languages: ["Shell"]
languagePcts: [95]
stars: 26
forks: 8
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 9
recentReleases: 2
createdAt: "2026-02-02T10:04:49Z"
lastCommitAt: "2026-12-16T14:46:58Z"
lastReleaseAt: "2026-09-29T18:34:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 51
maintainers: ["LMuny"]
openGraphImageUrl: "https://opengraph.githubassets.com/254c5bd281e748861db09ed366d85f3d8cbf370301a2c296af5c578f7a56fe95/SaikoroAsh/Bash42"
---

# Bash 42
*Warning : you should know your commands and how they work before using this project.*
## Usage

Bash 42 only works in Bash for now, zsh is not supported.

If this is your first download, run this:

```sh
curl -LO https://github.com/SaikoroAsh/Bash42/releases/latest/download/Bash42.zip && unzip Bash42.zip -d ~ && echo ". ~/.Bash42/bash42.sh" >> ~/.bashrc && source ~/.bashrc
```
After your first download, you can run this command to update to the last version:

`b42`

## Contribute
To contribute, you can submit your changes, and the project contributors will check the pull requests daily to accept or reject them.

## FAQ
### How to update automatically ?
In your **.bashrc** file, add `b42` on the start of a new line after `. ~/.bash42` so it will run the update command on the start of the shell.

```sh
echo "b42" >> ~/.bashrc
```
### You don't know where to start ?
Run the `help42` command to see all that is available.
