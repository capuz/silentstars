---
repo: "wynandw87/claude-code-spinner-verbs"
name: "claude-code-spinner-verbs"
description: "6,300+ curated spinner verbs and spinner phrases for Claude Code across 153 themed categories"
readmeQualityOk: true
url: "https://github.com/wynandw87/claude-code-spinner-verbs"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["anthropic", "claude", "claude-code", "cli", "customization", "developer-tools", "spinner", "claude-code-settings", "spinner-verbs"]
stars: 162
forks: 19
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-02-18T14:18:17Z"
lastCommitAt: "2026-11-29T12:21:19Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 30
maintainers: ["wynandw87", "TrangOul", "broveer"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7bc92c4f0e9472497b49a6cdf3744bb891c60df1f2416061a8435c2222512fe/wynandw87/claude-code-spinner-verbs"
---

# Claude Code Spinner Verbs Collection

A curated collection of **6,463 spinner verbs** for [Claude Code](https://docs.anthropic.com/en/docs/claude-code). These display in the spinner while Claude is working.

**185 built-in defaults** + **6,278 additional verbs** across 157 themed categories.

## How to Add Verbs

Copy the entries you like from the categories below, then paste the following prompt into Claude Code. Every category has a **Copy as list** dropdown under its table with the same entries as quoted strings, so you can copy a whole category at once.

```
Add the following spinner verbs to my ~/.claude/settings.json using "mode": "append":

<paste your chosen entries here>
```

Claude Code will update your `settings.json` with the correct `spinnerVerbs` configuration.

### Manual Setup

Prefer to edit the file yourself? Add a top-level `spinnerVerbs` key to your `~/.claude/settings.json`:

```json
{
  "spinnerVerbs": {
    "mode": "append",
    "verbs": ["Second-breakfasting", "Silly-walking", "Great-scotting"]
  }
}
```
