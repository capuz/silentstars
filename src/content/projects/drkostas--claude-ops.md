---
repo: "drkostas/claude-ops"
name: "claude-ops"
description: "Tools for running many Claude Code chats on one machine"
readmeQualityOk: true
url: "https://github.com/drkostas/claude-ops"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "anthropic", "automation", "claude", "claude-code", "claude-skill", "cli", "developer-tools", "hooks", "iterm2"]
stars: 5
forks: 0
openIssues: 32
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-02T10:57:23Z"
lastCommitAt: "2026-12-24T10:50:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 83
undervaluedScore: 41
maintainers: ["drkostas"]
openGraphImageUrl: "https://opengraph.githubassets.com/31e714f7c8d1ad5d45f32fdedf3bfaf876d7f4f44fc21e0dd06af0de56447cc6/drkostas/claude-ops"
---

# claude-ops

claude-ops is a set of small tools for people who run many Claude Code chats on one Mac at the same time, in different project folders. It finds any chat from any folder, sends a message into a chat that is already running, starts chats inside tmux so they can be reached by name, wakes a chat from a scheduled job when something new happens, and adds a few hooks and skills that came out of daily use.

Everything here started as scripts I wrote for my own machine. I made them general and tested before publishing them.

## Install

```bash
pip install claude-ops
```

It needs Python 3.9 or newer and nothing else from PyPI. Sending into iTerm2 uses AppleScript, so that part works only on macOS. The tmux parts work wherever tmux does.

## Find any chat

Claude Code stores every chat under `~/.claude/projects`, and `claude --resume` only sees the chats of the folder you are in.

```bash
claude-ops sessions                 # all chats from every folder, newest first
claude-ops sessions login           # filter by title, first message, folder or branch
claude-ops search "pg_restore"      # search the full text of every chat (uses ripgrep if it can find it)
```
