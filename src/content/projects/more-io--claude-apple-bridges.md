---
repo: "more-io/claude-apple-bridges"
name: "claude-apple-bridges"
description: "Swift CLI bridges giving Claude Code native access to Apple Reminders, Calendar, Contacts, Notes, Mail and tmux — includes Claude Code skill with full command reference"
readmeQualityOk: true
url: "https://github.com/more-io/claude-apple-bridges"
homepage: "https://github.com/more-io/claude-apple-bridges"
language: "Swift"
languages: ["Swift"]
languagePcts: [83]
topics: ["ai-agents", "workflow-automation", "apple", "claude-code", "cli", "contacts", "eventkit", "macos", "mcp", "swift"]
stars: 50
forks: 6
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-02-22T14:17:20Z"
lastCommitAt: "2026-12-28T16:13:48Z"
lastReleaseAt: "2026-02-23T13:39:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 51
maintainers: ["tstoegi", "benedikt-buchert", "dpidan"]
openGraphImageUrl: "https://opengraph.githubassets.com/0bee6ae47c670d8427a97193fd071cf23fb6e138b44f28047e6fd5963914e756/more-io/claude-apple-bridges"
---

# Claude Apple Bridges

Swift CLI tools that give [Claude Code](https://claude.ai/claude-code) native access to Apple apps — Reminders, Calendar, Contacts, Notes, Mail, and tmux. Includes a [Claude Code skill](#skills) (`/apple-bridges`) with complete command reference for all bridges.

## Usage Examples with Claude Code

Once set up, you can ask Claude naturally in any Claude Code session. Here are real-world examples:

---

### Task & Project Management

> *"What's on my todo list for today?"*

Claude checks your Reminders and summarizes open items with due dates and priorities.

> *"I just finished the login bug fix — mark the GitHub issue and the reminder as done."*

Claude closes the GitHub issue and calls `reminders-bridge complete` in one step.

> *"Add a reminder to my 'Work' list to review the PR tomorrow morning."*

Claude creates the reminder with a due date set to tomorrow at 9:00.

---

### Calendar-Aware Scheduling

> *"I want to work on the Android release tomorrow — find a free slot and set a reminder."*

Claude checks `calendar-bridge tomorrow`, finds a free window, and sets the reminder due date accordingly — no double-booking.
