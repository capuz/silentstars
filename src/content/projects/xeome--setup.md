---
repo: "xeome/setup"
name: "setup"
description: "dotfiles"
readmeQualityOk: true
url: "https://github.com/xeome/setup"
language: "Python"
languages: ["Python", "QML", "Lua"]
languagePcts: [30, 23, 22]
stars: 39
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-04-19T12:02:59Z"
lastCommitAt: "2027-01-02T10:39:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 50
maintainers: ["xeome"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6dc1e88042ee725bc9eddc52961541b2b3d46b77e19dd8819c4d8f3d7211d23/xeome/setup"
---

This is my personal repo for my Arch linux configurations.

# Layout

- `home/` is what lands in `~`: every file sits at the path it has there. A
  `.j2` suffix marks a Jinja2 template, and git's own modes carry `+x` and
  symlinks. What a path cannot say is the manifest at the top of
  `infra/home.py`: the directories that hold nothing else, the private paths,
  the files a program rewrites.
- `infra/` is the deploy, one [pyinfra](https://pyinfra.com) run of
  `infra/apply.py`: `~` from `home/`, then packages and `/etc` drop-ins from
  `infra/deploy.py`.
- `tools/` is never deployed: build scripts and tests, run from the repo.

`infra/data.py` holds the graphite palette (graphite-ui's tokens), the terminal colours and what
differs between machines, each once. Every themed config is a template that
reads it, the boot console's colours included, and `tools/data.test.py` fails
when one of its values is written out anywhere else.

`dots` applies the repo. The repo wins over an edit made in `~`, so look
before applying over one:
