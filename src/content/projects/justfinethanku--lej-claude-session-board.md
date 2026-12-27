---
repo: "justfinethanku/lej-claude-session-board"
name: "lej-claude-session-board"
description: "Claude Code skill: a manager session and the LEJ Session Board for running many Claude Code sessions in one project"
readmeQualityOk: true
url: "https://github.com/justfinethanku/lej-claude-session-board"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [70, 24]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-09-30T00:21:09Z"
lastCommitAt: "2026-12-27T07:43:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 33
maintainers: ["justfinethanku"]
openGraphImageUrl: "https://opengraph.githubassets.com/dcb2e42ac7bf52b8c669afc35648f794a809cffc3698d036ac5d8d84733f9049/justfinethanku/lej-claude-session-board"
---

# LEJ Claude Session Board

A Claude Code skill for running a lot of Claude Code sessions in one project without losing track of them.

One session becomes the **manager**. Every other session in the project folder reports to it: when it starts something, when it needs you, before it touches shared code or deploys, and when it's done. The manager keeps one page current, the **LEJ Session Board**. It's a local HTML file in your project folder that reloads itself every minute:

- **An overview up top:** a paragraph on what's happening now and one on what already happened.
- **A collapsed section per open session:** its title and what it needs from you. Urgent sessions come first, then ones with questions, then the rest. Click to open its state, where it stands and its questions.
- **Recommended answers:** each question has two or three options, one marked Recommended, plus **Write your own answer**. Copy puts the session's name and `Re: <question>` above your reply, so the manager knows where it goes. Paste it in the session, or paste a batch back to the manager and it relays each one. **Copy all answers** answers a whole session in one paste.
