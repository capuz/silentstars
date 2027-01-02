---
repo: "naheel0/dev-skills"
name: "dev-skills"
description: "Agent skills for developers who publish on DEV.to: draft in your voice, strip machine tells, and change a tactic only after ten audited posts."
readmeQualityOk: true
url: "https://github.com/naheel0/dev-skills"
homepage: "https://dev-skills.naheel.me"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["agent-skills", "ai-agents", "claude-code", "content-creation", "developer-tools", "devto", "opencode", "writing", "copilot", "ai-writing"]
stars: 153
forks: 1
openIssues: 0
closedIssues: 0
watchers: 5
contributors: 1
recentReleases: 5
createdAt: "2026-11-18T16:38:12Z"
lastCommitAt: "2026-12-31T17:00:54Z"
lastReleaseAt: "2026-12-31T17:01:07Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 78
undervaluedScore: 27
maintainers: ["naheel0"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1463064070/c31f3912-a02a-455d-b231-ece31362a2b2"
discussionCount: 1
promoted: true
postedAt: "2026-12-17T01:47:25.846Z"
---

# dev-skills

Agent skills for developers who publish on DEV.to: draft in your voice, strip machine tells, audit what earned attention, and change a tactic only after ten audited posts. Nine skills for OpenCode, Claude Code, and any agent that loads `SKILL.md` files.

## Install

Node is only needed for `npx`; the scripts themselves need Python 3.9+.

```bash
npx skills add naheel0/dev-skills
```

The CLI prompts for your agent and scope. To take only some skills, pass `--skill`:

```bash
npx skills add naheel0/dev-skills --skill dev-post --skill dev-learn
```

The `dev-learn` helper script ships inside that skill, so it works from the folder the CLI installs. You can call it through the optional Node wrapper (`npx naheel0/dev-skills`, fetched from GitHub) instead of typing the Python path:

```bash
npx naheel0/dev-skills init     # create ~/.claude/devto: devto.db, log.md, weights.json
npx naheel0/dev-skills doctor   # check Python, API key, schema and sibling skills
```
