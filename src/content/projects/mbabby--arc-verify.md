---
repo: "mbabby/arc-verify"
name: "arc-verify"
description: "Zero-dependency Agent Skill & local claim-evidence verifier that catches hallucinated citations, dead links, and stale technical claims."
readmeQualityOk: true
url: "https://github.com/mbabby/arc-verify"
homepage: "https://mbabby.github.io/arc-verify/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["agent-skills", "ai-verification", "claude-code-skill", "codex-skill", "fact-checking", "llm-hallucination"]
stars: 6
forks: 0
openIssues: 44
closedIssues: 38
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-09T02:25:52Z"
lastCommitAt: "2026-12-01T09:04:38Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "under_pressure"]
healthScore: 88
undervaluedScore: 49
maintainers: ["mbabby"]
openGraphImageUrl: "https://opengraph.githubassets.com/741d41b6e0492671bd45cfe9a6a749d3aa02f2eea15c21d90767b6ff6d7fe7c5/mbabby/arc-verify"
---

A plugin for Claude Code, Codex, and Cursor that spawns a <b>second, skeptical AI</b> to fact-check your AI-written docs and catch dead links or outdated claims before you publish.

---

## Why This Exists (The 10-Second Problem)

You ask Claude Code or Codex to write a tech spec, RFC, architecture comparison, or blog post.
Then you ask in the same chat: *"Are you sure all of this is accurate?"* — and it confidently replies: *"Yes, looks great!"*

Then you publish it and get burned: **a flag was deleted 4 months ago, a spec changed, or two cited URLs are 404s.**

**ARC Verify fixes that.** Instead of trusting the same AI to grade its own homework, it checks every link for 404s and hands your claims to a **fresh, isolated AI session** whose only job is to prove your draft wrong against official docs.

---

## ⚡ Install in 10 Seconds

### Option 1: Install as an Agent Skill (Recommended)

```sh
# Works in Claude Code, Codex, Cursor, and Antigravity (zero dependencies)
npx skills add mbabby/arc-verify
```

Or in **Claude Code** as a native plugin:

```text
/plugin marketplace add mbabby/arc-verify
/plugin install arc-verify
```
