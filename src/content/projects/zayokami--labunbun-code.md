---
repo: "zayokami/labunbun-code"
name: "labunbun-code"
description: "LaBunbun Code is an AI-driven terminal coding agent that supports access to a range of models, including ChatGPT, Claude, DeepSeek, Kimi, and GLM."
readmeQualityOk: true
url: "https://github.com/zayokami/labunbun-code"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai", "ai-agents", "ai-tools", "typescript", "bun", "bunjs", "open-source"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-08-21T09:41:38Z"
lastCommitAt: "2026-12-22T10:36:33Z"
lastReleaseAt: "2026-11-16T13:38:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 87
undervaluedScore: 51
maintainers: ["zayokami"]
openGraphImageUrl: "https://opengraph.githubassets.com/e5cc967e106fd93317c885f79b39d4320467a53483b694c8d3234790f0bf89f3/zayokami/labunbun-code"
fundingLinks: ["CUSTOM:https://github.com/zayokami/labunbun-code#sponsor"]
---

# LaBunbun Code

LaBunbun Code is a terminal coding agent.

```bash
labunbun                              # start the interactive session
labunbun -p "fix the failing tests"   # run one prompt, print the result
```

## Description

LaBunbun Code reads files, changes files, and runs commands. It sends your requests to one language model. The model calls the tools below to do the work.

### Tools

| Tool | Purpose |
|------|---------|
| `Bash` | Run a command. It also runs a command in the background. |
| `BashOutput` | Read the output of a background command. |
| `KillBash` | Stop a background command. |
| `Read` | Read a file. |
| `Write` | Write a new file. |
| `Edit` | Replace exact text in a file. The tool shows a diff first. |
| `Grep` | Search file content with a regular expression. |
| `Glob` | Find files with a name pattern. |
| `LS` | List the content of a directory. |
| `Digest` | Print the SHA-256 hash of the content of each named file. |
| `InspectSqlite` | Report the structure and sample rows of a SQLite database file. |
