---
repo: "fluffypony/nsh"
name: "nsh"
description: "your terminal, but it talks back"
readmeQualityOk: true
url: "https://github.com/fluffypony/nsh"
homepage: "https://nsh.tools"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 500
forks: 187
openIssues: 4
closedIssues: 5
watchers: 14
contributors: 6
recentReleases: 0
createdAt: "2026-02-08T18:14:16Z"
lastCommitAt: "2026-12-30T10:59:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 33
maintainers: ["fluffypony", "al-global-tech", "hexcreator"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2f2288e38a2144ea3d5a946fac329689629c270a5f2c2d8cc308a43985845b4/fluffypony/nsh"
---

# nsh - The Natural Shell

*Your shell already saw you fail - now it can actually help*

**AI-powered shell assistant for `zsh`, `bash`, `fish`, and PowerShell.**

nsh lives in your terminal. It records command history, understands your project context, reads your scrollback, and turns natural-language requests into shell commands or direct answers - all without leaving your prompt.

```
? why did my last command fail
? set up a python virtualenv for this repo
? fix
```

nsh prefills commands at your prompt for review before execution. It never runs anything blindly (unless you enable autorun mode).

---

## How it works

nsh wraps your shell in a PTY, capturing scrollback and command history into a local SQLite database. When you ask a question with `?`, nsh builds context from your OS, shell, working directory, recent terminal output, project structure, git state, and conversation history, then streams a response from your configured LLM provider.
