---
repo: "kdeps/kdeps"
name: "kdeps"
description: "Declarative AI workflow orchestration in YAML: deterministic steps, served as an API, bot or MCP server, even offline."
readmeQualityOk: true
url: "https://github.com/kdeps/kdeps"
homepage: "https://kdeps.com"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["agent", "llms", "workflow", "yaml", "orchestration", "ai", "llamafile", "nvidia", "agentic", "gguf"]
stars: 40
forks: 9
openIssues: 0
closedIssues: 798
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2024-08-01T01:46:41Z"
lastCommitAt: "2027-01-02T10:38:11Z"
lastReleaseAt: "2027-01-02T09:29:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 67
maintainers: ["jjuliano"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/836501717/81bba773-3b05-4680-9d12-d15b311c38e8"
discussionCount: 1
---

Make agents that <a href="https://kdeps.com/workflow/answer-from-documents">answer questions from your documents</a>, <a href="https://kdeps.com/workflow/categories">sort your email</a> or <a href="https://kdeps.com/workflow/chat-bots">reply in a chat</a>.<br>
  You write the steps as short text files (YAML). One open-source program runs them<br>
  on your own computer or server, with a local model, or with a cloud model and your own key.

---

An API call, a chat message, a file or a schedule starts a run. The steps run in the order that you set. A step is a check, a model call, an HTTP request, a SQL query or [your own Python script](https://kdeps.com/workflow/resources/python). The answer goes out as JSON, a chat message, an email or a file.

**What is different:** the whole agent is a folder of files. You review it in git, you test it with `kdeps test`, and you ship it together with its model as one binary, a container or a bootable ISO. Many other tools keep the logic in a web editor, need a cloud model, or leave the server for you to write.

## Quickstart

This takes about five minutes and needs no account.
