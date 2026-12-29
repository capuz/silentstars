---
repo: "icarcal/pomodoro-cli"
name: "pomodoro-cli"
description: "Simple pomodoro timer"
readmeQualityOk: true
url: "https://github.com/icarcal/pomodoro-cli"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["pomodoro-technique", "tomato", "timer", "pomodoro-cli"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2016-03-19T22:55:09Z"
lastCommitAt: "2026-12-29T17:49:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 55
maintainers: ["icarcal"]
openGraphImageUrl: "https://opengraph.githubassets.com/af89af95c75f237f1ecc9e6efdb713bbab5ae330f8be3ae07f908e4d7da0c11c/icarcal/pomodoro-cli"
---

# pomodoro-cli

A simple [Pomodoro](https://en.wikipedia.org/wiki/Pomodoro_Technique) timer for your terminal.

```
$ pomodoro-cli
07:30 [===============                                   ] 25:00
```

- Progress bar in the terminal, in the color you choose
- Desktop notification when the time is up, on Windows, macOS and Linux
- Built-in sounds for work, breaks and custom timers, or your own sound file
- Runs your own commands when a timer starts, ends or is interrupted

## Install

Requires Node.js 22.22.2+, 24.15+ or 26+.

```sh
npm install -g pomodoro-cli
```

Or run it without installing:

```sh
npx pomodoro-cli
```

## Usage

| Command | Timer |
|---|---|
| `pomodoro-cli` | 25 minutes of work |
| `pomodoro-cli -s` | 5-minute short break |
| `pomodoro-cli -l` | 10-minute long break |
| `pomodoro-cli -t 45` | 45 minutes, or any whole number |

Press <kbd>Ctrl</kbd>+<kbd>C</kbd> to stop a timer early.
