---
repo: "HarshVirani914/otium"
name: "otium"
description: "Otium: your evenings back. An overnight job-application pipeline on your own Mac: tailors your CV from facts you approved, applies one by one, hands back what it is unsure about."
readmeQualityOk: true
url: "https://github.com/HarshVirani914/otium"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["ai-agents", "automation", "claude-code", "codex", "hermes-agent", "job-application", "job-search", "macos", "mcp", "model-context-protocol"]
stars: 6
forks: 0
openIssues: 9
closedIssues: 141
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-15T08:53:45Z"
lastCommitAt: "2026-12-22T09:38:40Z"
lastReleaseAt: "2026-12-07T12:25:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 61
maintainers: ["HarshVirani914"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1458612820/f6dd8e57-afda-4483-aeba-f50fa6414dfa"
discussionCount: 1
---

It finds relevant jobs, writes a CV and cover letter for each, fills in the applications,
  and hands back anything it is unsure about.

```bash
npm create otium
```

  Needs macOS, Node 26+, git, Google Chrome and an AI agent such as Claude Code or Hermes.<br>

## Quick start

**1. Set up.** `npm create otium` clones Otium into `./otium` and starts a guided setup. It installs
missing tools, helps you write down your facts, asks what jobs you want, and connects your agent
and mailbox. Secrets go to the macOS Keychain.

**2. Try it without sending anything.**

```bash
otium login        # sign in to the job boards once (you type the passwords)
otium start        # start the services
otium run dry      # a whole run that stops before every Submit
otium open         # the dashboard
```

The dashboard shows the jobs it picked, the CV and letter for each, and what needs you.

**3. Go live** when the drafts look right.

```bash
otium run live
otium set_schedule --harness hermes --days '["mon","tue","wed","thu","fri"]' --time 08:30 --dry-run=false   # optional: start by itself
```
