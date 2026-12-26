---
repo: "endlessblink/master-plan"
name: "master-plan"
description: "AI-native task management for Claude Code. Track tasks in MASTER_PLAN.md — pick, save, ship."
readmeQualityOk: true
url: "https://github.com/endlessblink/master-plan"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [76, 24]
topics: ["agent-skills", "ai-workflow", "claude-code", "claude-code-plugin", "master-plan", "productivity", "task-management"]
stars: 26
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-23T17:57:58Z"
lastCommitAt: "2026-12-26T23:45:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 24
maintainers: ["endlessblink", "jcbmrrs"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ed7372c60bfbbb47acdc7a514ac4ac810d90a97bb31cc2dd2ac41b79c48c0aa/endlessblink/master-plan"
---

# master-plan

A task list agents cannot forget, **and** an optional multi-agent coordination board for **Claude Code**, **OpenAI Codex**, and **Antigravity**.

```
/master-plan:task → /master-plan:next → /master-plan:board (claim & notes) → /master-plan:save → /master-plan:done
```

## The plan: nothing falls between the chairs

Agents say "I'll remember" and then forget. From version 3 the plan does the remembering, in every project where you turn it on:

- **Every message you type is recorded, word for word**, before the agent sees it. The agent has to say what became of it: a task, an answer, or nothing to do and why. Messages from scripts and other agents are kept apart, so they do not flood the list.
- **Every conversation opens with what is open**: messages nobody settled, tasks waiting for you, work that stalled, due dates.
- **The agent is stopped before it finishes** with one of your messages unsettled, or with a task in hand and no word on where it stands. At most twice, so it never gets stuck; what is left is shown to the next conversation.
