---
repo: "voidful/claude-html-report-skill"
name: "claude-html-report-skill"
description: "Claude Code skill for interactive HTML reports with GitHub Pages publishing"
readmeQualityOk: true
url: "https://github.com/voidful/claude-html-report-skill"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [73, 27]
stars: 21
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-09T18:17:41Z"
lastCommitAt: "2026-12-26T20:39:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 16
maintainers: ["voidful"]
openGraphImageUrl: "https://opengraph.githubassets.com/e438aa0b0f07b6846619a372772213419f3f669b613d10001e6561629b2635c5/voidful/claude-html-report-skill"
---

# claude-html-report-skill

A Claude Code skill that makes Claude generate **rich, interactive HTML reports** instead of markdown — and publishes them to your own GitHub Pages site so you can share a public URL.

> **This is a GitHub template.** Click ▸ **Use this template** at the top of the page to create your own copy. Forking is the wrong choice here (forks are for upstream PRs; templates are for "clone and diverge", which is what reports are).

---

## Try a private draft first

From this checkout or an extracted ZIP, run these commands with Python 3.
They create one ignored HTML file. No credentials or Pages setup are required.

```sh
mkdir -p .drafts
cp -n .claude/skills/html-report/templates/offline.html .drafts/review.html
python3 .claude/skills/html-report/scripts/publish.py .drafts/review.html --draft
```

Open the printed path in your browser. The sample displays **Weekly support
review**. Edit the HTML title and heading to name your own report.
The title passed when publishing labels the index and commit only.
