---
repo: "L1ch404/joLink-runtime"
name: "joLink-runtime"
description: "A Java MCP server for AI coding agents. Run and debug Spring Boot applications, incrementally compile Maven and Gradle projects, and rerun JUnit tests faster — without an IDE."
readmeQualityOk: true
url: "https://github.com/L1ch404/joLink-runtime"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["coding-agent", "java", "java-debugger", "jdwp", "mcp", "mcp-server", "model-context-protocol", "ai-agents", "coding-agents", "junit"]
stars: 20
forks: 5
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-07-20T17:11:03Z"
lastCommitAt: "2026-12-28T14:28:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 34
maintainers: ["L1ch404"]
openGraphImageUrl: "https://opengraph.githubassets.com/7242f338c6a7eeed06cee01ed73909ed45673a9cd292fa2e49bc7d654d541fcc/L1ch404/joLink-runtime"
---

# joLink Runtime

English | [简体中文](https://github.com/L1ch404/joLink-runtime/blob/HEAD/README.zh-CN.md)

**joLink is a lightweight MCP server that lets AI coding agents compile, test, run, and debug Java projects locally without opening an IDE.**

After an edit, your agent can run the relevant tests and apply the change to a running service. If an endpoint still returns the wrong result, the agent can set a breakpoint and inspect the values that sent the request down the wrong branch.

**After a one-file Java edit, joLink delivered a median 2.84× speedup when rerunning selected tests.** It beat the project's Maven or Gradle command in 93 of 107 comparable open-source projects.

**The median speedup reached 8.3× for the 28 projects where the native command took over 5 seconds.** joLink was faster in 26 of them.

[Install](#install) · [Benchmarks](#benchmarks) · [Example](#what-it-can-do) · [Usage guide](https://github.com/L1ch404/joLink-runtime/blob/HEAD/docs/usage.md)
