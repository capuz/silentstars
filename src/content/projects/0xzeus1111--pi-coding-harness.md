---
repo: "0xZeus1111/pi-coding-harness"
name: "pi-coding-harness"
description: "Model sets the ceiling, harness sets the floor. Currently fully supports pi."
originalDescription: "模型定上限，harness 定下限。当前完整支持 pi。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/0xZeus1111/pi-coding-harness"
homepage: "https://www.npmjs.com/package/pi-coding-harness"
language: "Shell"
languages: ["Shell"]
languagePcts: [91]
topics: ["ai-agents", "coding-agent", "pi", "agent-harness", "ai-coding", "ai-agent-skills", "developer-tooling", "llm", "software-quality", "tdd"]
stars: 6
forks: 0
openIssues: 6
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 7
createdAt: "2026-11-22T05:34:02Z"
lastCommitAt: "2026-12-22T12:43:23Z"
lastReleaseAt: "2026-12-17T04:49:42Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 50
maintainers: ["0xZeus1111"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1467246397/9f25e646-7f4a-437f-9630-5fd724fd03c4"
discussionCount: 0
---

# pi Coding Harness

Simplified Chinese | **[English](https://github.com/0xZeus1111/pi-coding-harness/blob/HEAD/README.en.md)**

## Two Incidents to Start With

An agent finishes changing code in your project and reports: "All tests pass." You check the session log, and it never ran a single test. In another scenario, a test turns red, and the agent's first reaction is to change the test's expected values to match the current behavior.

Weak models make this kind of mistake, and strong models do too, just more covertly: they know to say "verified," while the so-called "verification" was only a single compile. The shared root cause of both incidents is that the rules are written in the prompt, so whether they get followed depends entirely on the model's self-discipline, and self-discipline is unreliable.
