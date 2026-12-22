---
repo: "luckberonne/rewrite-it-in-rust"
name: "rewrite-it-in-rust"
description: "🦀 Have you considered rewriting it in Rust? Agent Skills, a Claude Code plugin and a CLI to migrate any codebase (C, C++, Python, JS/TS, Go, Java, …) to Rust incrementally, with parity tests and an honest go/no-go."
readmeQualityOk: true
url: "https://github.com/luckberonne/rewrite-it-in-rust"
homepage: "https://luckberonne.github.io/rewrite-it-in-rust/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["agent-skills", "ai-agents", "c2rust", "claude-code", "claude-code-plugin", "claude-skills", "code-migration", "codex", "cpp-to-rust", "cursor"]
stars: 17
forks: 1
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-16T23:50:39Z"
lastCommitAt: "2026-12-22T10:41:46Z"
lastReleaseAt: "2026-12-17T03:01:45Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 82
undervaluedScore: 42
maintainers: ["luckberonne"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1499936657/e851ffe3-5e5a-4da4-9d05-1b7fde0d140e"
discussionCount: 0
---

**Agent skills, a Claude Code plugin and a CLI to move a codebase to Rust one module at a time, and prove
nothing changed.** It also tells you when not to.

> **Have you considered rewriting it in Rust?**
> — someone in every comment section, ever

Now your coding agent can say it too, except **this one brings a plan, a parity test suite and an
exit strategy**.

**rewrite-it-in-rust** is a field kit for migrating *any* codebase to Rust — C, C++, Python,
JavaScript/TypeScript, Go, Java/Kotlin, C#, Ruby, PHP, Elixir, shell scripts, even COBOL — **incrementally**,
one module at a time, with proof that nothing broke. It ships as:

- 🧠 **13 Agent Skills** (work in Claude Code, Codex, Cursor, Gemini CLI, Copilot, OpenCode, Windsurf and
  anything that reads `SKILL.md`)
- 🔌 **A Claude Code plugin** with slash commands (`/riir:scan`, `/riir:plan`, `/riir:port`, …) and
  three subagents (porter, parity checker, unsafe auditor)
- 🦀 **`cargo riir`**, a tiny CLI that scans a codebase, plans migration waves, maps more than 1,200
  library names to Rust crates, diffs old vs new behaviour and grades your `unsafe`

It's a meme on the outside and a migration playbook on the inside.
