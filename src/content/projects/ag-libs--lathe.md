---
repo: "ag-libs/lathe"
name: "lathe"
description: "Java language server that learns your project from its build: javac-accurate analysis for Maven, Gradle and OpenJDK, in Neovim, VS Code, Emacs, Zed and AI agents (MCP)."
readmeQualityOk: true
url: "https://github.com/ag-libs/lathe"
language: "Java"
languages: ["Java"]
languagePcts: [82]
topics: ["emacs", "gradle", "java", "javac", "language-server", "lsp", "maven", "mcp", "neovim", "openjdk"]
stars: 39
forks: 4
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-05-09T19:43:18Z"
lastCommitAt: "2026-12-01T11:57:03Z"
lastReleaseAt: "2026-09-25T22:58:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 47
maintainers: ["agavrilov76"]
openGraphImageUrl: "https://opengraph.githubassets.com/6cc644c4540ddf2aa423bf004a2377f788444a9408073d65eb677c320a0a778b/ag-libs/lathe"
---

# Lathe

Lathe is a Java language server that learns your project from its build.
It runs `javac` as you edit using compiler settings from Maven, Gradle, or the OpenJDK `make` build.
When one module generates a class and another imports it, you can follow that import straight to the generated Java source.

[Set up a project](#set-up-a-project) · [Editors](#editors) · [Compared with JDT LS](#compared-with-jdt-ls) · [AI agents](#ai-agents)

*In Neovim, you can run a main method, rerun a single test, or stop at a breakpoint using the classes your build already compiled.*

## Set up a project

Register Lathe in your build and run one build from the project root.
Commit the registration, and every checkout and worktree of the project gets Lathe.
The build installs the language server and creates the `.lathe/` workspace that your editor or coding agent uses.
Your usual builds then keep that workspace current, and Lathe writes a `.gitignore` inside it, so git ignores it.
