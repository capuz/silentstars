---
repo: "RikaCelery/N_m3u8DL-RE_Command_Generator"
name: "N_m3u8DL-RE_Command_Generator"
description: "A command-line generator for N_m3u8DL-RE"
originalDescription: "一个N_m3u8DL-RE命令行生成器"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/RikaCelery/N_m3u8DL-RE_Command_Generator"
language: "HTML"
languages: ["HTML", "JavaScript"]
languagePcts: [58, 23]
stars: 31
forks: 4
openIssues: 0
closedIssues: 11
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-12-03T04:16:04Z"
lastCommitAt: "2026-12-08T13:46:26Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 37
maintainers: ["RikaCelery"]
openGraphImageUrl: "https://opengraph.githubassets.com/4676157412d6f41137e907e191aac3f6ec4b5e9a59c79b853bcab14f67f8d6b2/RikaCelery/N_m3u8DL-RE_Command_Generator"
---

# N_m3u8DL-RE_Command_Generator

Command-line generator for [N_m3u8DL-RE](https://github.com/nilaoda/N_m3u8DL-RE).

## Usage

Open the [web generator](https://rikacelery.github.io/N_m3u8DL-RE_Command_Generator/), enter a link or file, select the parameters and terminal, then copy the command. Unmodified options are not passed by default. The original CLI-to-RE page is kept separately. If an old parameter cannot be reliably converted, the page will clearly mark it, so please check these notices after conversion.

## Local browser preview

Run `npm run preview` in the repository root, then open the `http://127.0.0.1:8000/` address shown in the terminal. The preview server only listens on localhost and does not require installing dependencies first. Do not double-click `index.html` directly, because browsers restrict module loading under `file://`. If the port is in use, use `npm run preview -- 8001`.

To verify each field (including the PowerShell and Bash/Zsh command output) with real Chromium:

~~~sh
npm ci
px playwright install chromium
npm test
npm run test:browser
~~~
