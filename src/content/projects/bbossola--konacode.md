---
repo: "bbossola/konacode"
name: "konacode"
description: "A personal experiment to learn: a coding agent in plain Java. No framework, no API key, runs on a local model."
readmeQualityOk: true
url: "https://github.com/bbossola/konacode"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["agentic-ai", "ai", "ai-agents", "developer-tools", "java", "java-21", "llm", "local-ai", "local-llm", "no-framework"]
stars: 6
forks: 1
openIssues: 12
closedIssues: 11
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-21T13:51:53Z"
lastCommitAt: "2026-12-18T15:07:41Z"
lastReleaseAt: "2026-08-30T11:13:02Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 77
undervaluedScore: 48
maintainers: ["bbossola", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6253f9e7d92709afe6f2f64cf6d009e9c96d118e71bf7ea4e1493bd31ad2fbdd/bbossola/konacode"
---

```
 █████
░░███
 ░███ █████  ██████  ████████    ██████
 ░███░░███  ███░░███░░███░░███  ░░░░░███
 ░██████░  ░███ ░███ ░███ ░███   ███████
 ░███░░███ ░███ ░███ ░███ ░███  ███░░███
 ████ █████░░██████  ████ █████░░████████
░░░░ ░░░░░  ░░░░░░  ░░░░ ░░░░░  ░░░░░░░░
```

**A coding agent in Java 21.** No framework, no orchestration library, no magic — a loop, six
tools, and a language model with opinions.

## The whole trick

Watching an agent chain file reads together, spot a bug and fix it feels like watching something
think. Underneath, it is this:

1. Send the conversation — *all of it, every time* — to the model, along with descriptions of
   the tools it is allowed to call.
2. If the model answers with text, print it. Done.
3. If it answers with a tool call instead, run the tool, append the result to the conversation,
   and go back to step 1.

That is `Agent.respond()`. Nobody taught the model to list a directory before reading a file, or
to re-read a file after a failed edit. That behavior emerges from the loop and the tool
descriptions alone.
