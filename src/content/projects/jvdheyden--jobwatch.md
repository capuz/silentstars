---
repo: "jvdheyden/jobwatch"
name: "jobwatch"
description: "Automated tracker for job listings"
readmeQualityOk: true
url: "https://github.com/jvdheyden/jobwatch"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 9
forks: 3
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-03-20T16:05:43Z"
lastCommitAt: "2026-12-26T10:27:26Z"
status: "thriving"
tags: []
healthScore: 86
undervaluedScore: 58
maintainers: ["jvdheyden", "dkosmi"]
openGraphImageUrl: "https://opengraph.githubassets.com/5434559a2eae7f6f9de72500732b67935cef7db2d6bc6865e5ace461dd719bb0/jvdheyden/jobwatch"
---

# jobwatch
jobwatch helps technical job seekers find relevant roles from direct sources before they are buried on large job boards.

It monitors company career pages and other unaggregated sources you choose, reads the full job description, and matches jobs against your CV and preferences. Instead of noisy keyword alerts, you get a short digest of opportunities that are actually worth your attention.

Example:

### Quick start:
1. `git clone git@github.com:jvdheyden/jobwatch.git && cd "$(basename "$_" .git)"`
2. `bash scripts/bootstrap_machine.sh --agent {claude,codex,gemini}`
3. Optional: run `bash scripts/start_setup_agent.sh --agent {claude,codex,gemini}` only if bootstrap did not start guided setup automatically or was invoked with `--no-start-setup-agent`.

For a more detailed set-up guide, see [New User Setup](#new-user-setup).

## Why use it?

- **Find roles earlier:** track company pages and other direct sources, not just aggregators.
- **Better matching:** evaluate the full job description against your CV and preferences, not just keywords.
- **Stay focused:** get a concise digest by email, Telegram, or as Markdown.

## Who is it for?

jobwatch is a good fit if you:
