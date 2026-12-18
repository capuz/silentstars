---
repo: "Yu-Robotics/remote-cli"
name: "remote-cli"
description: "Control Claude Code & Gemini CLI from your phone via Feishu. Broken config? Service down? Send one message — your AI agent diagnoses and fixes it while you're away"
readmeQualityOk: true
url: "https://github.com/Yu-Robotics/remote-cli"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-18T02:26:02Z"
lastCommitAt: "2026-12-18T09:55:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 60
maintainers: ["YUV-Team"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb8121a03f16057801600c701b481c35d89b6c11f0a576830755010d1854fbcc/Yu-Robotics/remote-cli"
---

# Remote CLI - Control Claude Code / AGY CLI / Codex CLI / OpenCode CLI / Kimi Code CLI / ZCode / Pi from Mobile via Feishu

Remote control your Claude Code, AGY CLI (Antigravity), Codex CLI (OpenAI), OpenCode CLI, Kimi Code CLI, ZCode, or Pi from anywhere using your mobile phone through Feishu (Lark) messaging. Continue coding when away from your computer with a mobile-friendly interface.

[中文文档](https://github.com/Yu-Robotics/remote-cli/blob/HEAD/README_ZH.md)

## Model settings recovery

Model discovery and settings controls can use native defaults without replaying obsolete
remote-cli startup preferences. Ordinary commands, workers and timers keep their configured
model; `/clear` preserves preferences. Saved offline ACP and Pi controls load the exact
selected conversation, preserving history, approval policy and scheduling identity. A missing
or mismatched session is an error; settings never allocate a replacement to evade recovery.
AGY also retains its guarded deferred model-confirmation path.
