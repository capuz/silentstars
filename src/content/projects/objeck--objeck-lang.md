---
repo: "objeck/objeck-lang"
name: "objeck-lang"
description: "Object-oriented and functional language with a JIT-compiled VM for AMD64 and ARM64, built-in ML, NLP, computer-vision and LLM libraries, and a browser playground. Small, cross-platform and fast."
readmeQualityOk: true
url: "https://github.com/objeck/objeck-lang"
homepage: "https://objeck.org"
language: "C++"
languages: ["C++", "C"]
languagePcts: [52, 31]
topics: ["arm64", "cplusplus", "jit-compilation", "memory-management", "runtime-system", "linux", "macos", "windows", "x64", "c"]
stars: 168
forks: 13
openIssues: 9
closedIssues: 644
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2014-06-08T03:25:12Z"
lastCommitAt: "2026-12-29T11:56:29Z"
lastReleaseAt: "2015-09-23T02:23:06Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "community_hub"]
healthScore: 100
undervaluedScore: 45
maintainers: ["objeck"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/20608381/5499b545-3062-4432-b8ff-4bfb4074d08f"
discussionCount: 101
---

Tools, agents, MCP and local models are built in. Object-oriented, functional and fast.

Objeck is a general-purpose programming language with its own compiler and runtime. You write a program in a `.obs`
file, compile it with `obc` and run it with `obr`.

**New to Objeck?** [Start here](https://github.com/objeck/objeck-lang/blob/HEAD/docs/GETTING_STARTED.md): install it, write your first program and run it, step by step.

## An agentic language and runtime

Objeck can give AI assistants your own code to use, through MCP (Model Context Protocol). A function is a tool, a program is an MCP server, and an agent is a loop with limits. A doc comment with `@tool` is the whole declaration; the schema comes from the types.
