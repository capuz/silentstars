---
repo: "Klaster1/timer-5"
name: "timer-5"
description: "A simple time-tracking tool"
readmeQualityOk: true
url: "https://github.com/Klaster1/timer-5"
homepage: "https://klaster1.github.io/timer-5"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["time-tracking-app", "time-tracker", "time-tracking", "time-management-app", "time-management", "time-management-tools"]
stars: 59
forks: 13
openIssues: 0
closedIssues: 29
watchers: 2
contributors: 3
recentReleases: 8
createdAt: "2020-11-29T11:28:08Z"
lastCommitAt: "2026-12-16T09:12:16Z"
lastReleaseAt: "2026-12-16T09:12:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 97
undervaluedScore: 59
maintainers: ["Klaster1", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/316935942/181b08bc-ba81-4709-9919-4a7e34d3c3f9"
---

# Timer

[Timer](https://klaster1.github.io/timer-5) is a simple time tracking tool. Create a task, click "Start"/"Stop", see how much the task took, repeat. The filter panel finds tasks by name and date, and its chart shows the time of each task per day, or per hour for a day or two.

All the data is kept in the `localStorage`, it does not leave your device, ever. To manage the data, use "Export" (to JSON) and "Import" features. A test data set can be found [here](https://gist.githubusercontent.com/Klaster1/a456beaf5384924fa960790160286d8a/raw/179c67dad43c66d48fb7c766f1e19b58df4c64cf/games.json).

Originally created back in 2011 to track my time spent on video games, it eventually turned into sorts of Todo MVC, the project gets rewritten from scracth every several years as a learning excercise. This is the fifth iteration. Some of previous Timer iterations:

- https://github.com/Klaster1/timer
- https://github.com/Klaster1/timer2

# Development

You will need Node.js 26.15 and npm 12.2.3 or newer. Node.js 26.15 comes with npm 11, so install npm 12 once:

```sh
npm install -g npm@12.2.3
```
