---
repo: "bitflight-devops/mcp-json-yaml-toml"
name: "mcp-json-yaml-toml"
description: "A structured data reader and writer like 'jq' and 'yq' for AI Agents"
readmeQualityOk: true
url: "https://github.com/bitflight-devops/mcp-json-yaml-toml"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["config-management", "jq", "json", "mcp", "mcp-server", "schema-validation", "toml", "yaml", "yq", "agentic-workflows"]
stars: 10
forks: 4
openIssues: 82
closedIssues: 55
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2025-11-17T03:05:23Z"
lastCommitAt: "2027-01-02T10:40:00Z"
lastReleaseAt: "2027-01-02T07:31:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 87
undervaluedScore: 76
maintainers: ["Jamie-BitFlight", "codspeed[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a629ca87fc4e5a8b8161e640c04ccf15bf4a45129d1ebe13a3a8592b71533928/bitflight-devops/mcp-json-yaml-toml"
---

---

AI agents edit data files well with their own tools. They are worse at finding out what a large file holds, and at noticing that an edit broke a file or its schema. This server does those two things. [The goals](https://github.com/bitflight-devops/mcp-json-yaml-toml/blob/HEAD/GOALS.md) say what the project is meant to achieve, and every pull request is checked against them.

## What the server does

- **Checks files against schemas.** You choose the schema, or the server finds one on SchemaStore.org that fits the name of the file.
- **Checks each edit.** The plugin for Claude Code, Codex, OMP, and Pi tells the agent when its edit tool broke a file, and what breaks its schema. It does not see files that a shell command changes. See [the check after each edit](https://github.com/bitflight-devops/mcp-json-yaml-toml/blob/HEAD/docs/after-edit-check.md).
- **Checks files before a commit.** A hook for prek, pre-commit, or husky stops a commit with a broken file or an error against an explicit schema, whoever made it. See [how to set up the hook](https://github.com/bitflight-devops/mcp-json-yaml-toml/blob/HEAD/docs/commit-hook.md).
