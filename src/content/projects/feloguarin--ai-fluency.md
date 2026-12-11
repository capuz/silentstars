---
repo: "Feloguarin/ai-fluency"
name: "ai-fluency"
description: "A free, private report on how you work with AI coding tools: 8 habits, a beta level, and one practical next step. Runs locally with Claude Code, Codex, Cursor and more."
readmeQualityOk: true
url: "https://github.com/Feloguarin/ai-fluency"
homepage: "https://feloguarin.github.io/ai-fluency/"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["ai", "ai-fluency", "claude-code", "codex", "cursor", "developer-tools", "privacy"]
stars: 85
forks: 8
openIssues: 6
closedIssues: 3
watchers: 3
contributors: 3
recentReleases: 1
createdAt: "2026-06-13T19:35:37Z"
lastCommitAt: "2026-12-11T19:57:23Z"
lastReleaseAt: "2026-12-11T01:47:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 31
maintainers: ["Feloguarin", "claude", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f0589382aacca74c721249d585a90efb4b0ca86d537563e1b5186634808c45d/Feloguarin/ai-fluency"
---

# AI Fluency

**A free, private report on how you work with AI coding tools.**

It reads the session history your AI tools already keep on your computer and shows you your
level, your 8 habits, and the one change that would help you most. Nothing is uploaded.

**[See an example report](https://feloguarin.github.io/ai-fluency/example/)** ·
**[Website](https://feloguarin.github.io/ai-fluency/)**

---

## Get your report

### Option 1: one command (finds your AI logs for you)

Open a terminal and paste this:

```bash
curl -fsSL https://github.com/Feloguarin/ai-fluency/releases/latest/download/insight.py | python3 - --source all -o ~/ai_fluency_report.html
```

It finds every AI tool on your computer by itself, builds one report and opens it in your
browser. It takes about a minute. Needs Python 3.8+ (already on most Macs and Linux machines).

```powershell
curl.exe -fsSL https://github.com/Feloguarin/ai-fluency/releases/latest/download/insight.py -o $env:TEMP\insight.py; if ($LASTEXITCODE -eq 0) { python $env:TEMP\insight.py --source all -o $HOME\ai_fluency_report.html }
```

Needs Python 3 from python.org or the Microsoft Store.
