---
repo: "liuyu-f/dsh-plugin-session-cascade-delete"
name: "dsh-plugin-session-cascade-delete"
description: "Permanently delete DeepSeek Harness sessions from the UI (header button + sidebar row menu) or via the session_delete tool: removes the log directory, projection cache and workspace accounting, cascades into the subagent sessions a session owns (your forked branches are never touched), and stops a running agent first."
originalDescription: "Permanently delete DeepSeek Harness sessions from the UI (header button + sidebar row menu) or via the session_delete tool: removes the log directory, projection cache and workspace accounting, cascades into the subagent sessions a session owns (your forked branches are never touched), and stops a running agent first."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/liuyu-f/dsh-plugin-session-cascade-delete"
homepage: "https://github.com/liuyu-f/dsh-plugin-session-cascade-delete"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["cordis", "deepseek-harness", "dsh-plugin", "session-management", "session-delete"]
stars: 11
forks: 3
openIssues: 3
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-10-04T00:30:32Z"
lastCommitAt: "2026-12-29T18:01:33Z"
lastReleaseAt: "2026-11-07T06:46:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 81
undervaluedScore: 47
maintainers: ["liuyu-f", "SnarkyGhost"]
openGraphImageUrl: "https://opengraph.githubassets.com/7dc6ae943b771521214233dc6dea29f85e5748b6afca57542c23f6471d337afa/liuyu-f/dsh-plugin-session-cascade-delete"
---

# Notice

This plugin was originally a personal plugin (open-sourced because it has been useful). However, I'm busy with work and do not plan to keep maintaining it. I may come back to it in a few months. It is currently maintained only by community developers. I recommend finding other suitable plugins that are actively maintained. A known maintained fork based on this repository: https://github.com/Squrralfish/dsh-plugin-session-cascade-delete. I am not responsible for that repository; it only shares the same logic and usage patterns.

# dsh-plugin-session-cascade-delete

> **UI deletion has been verified to work on `0.3.0-rc.5`.** (Since 0.3, route authorization is enforced by WebServer according to the `auth` policy; the delete route declares `required` and directly uses the admitted Peer.) Slot names and service signatures may change between versions, so please check them yourself for other versions.
>
> `engines.dsh` in `package.json` declares `>=0.2.0-rc.0 <0.4.0-0`; DSH will reject versions outside this range.

A simple, practical session deletion tool that permanently deletes sessions and their related data in DeepSeek Harness.
