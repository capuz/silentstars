---
repo: "Shuai-Lin2006/RecallForge"
name: "RecallForge"
description: "Turn course notes into source-linked lessons, practice, mock exams and Anki cards with your own AI agent. 自带 Agent 的大学复习工具。"
readmeQualityOk: true
url: "https://github.com/Shuai-Lin2006/RecallForge"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["agent-skills", "ai-agents", "anki", "education", "exam-preparation", "python", "spaced-repetition", "study-tools", "typst"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-14T11:32:20Z"
lastCommitAt: "2026-12-16T02:07:46Z"
lastReleaseAt: "2026-12-15T16:35:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 35
maintainers: ["Shuai-Lin2006"]
openGraphImageUrl: "https://opengraph.githubassets.com/8dd32df54293071dcd15165b23282360d50b536dca28e9b053479afa73660b14/Shuai-Lin2006/RecallForge"
---

**RecallForge** is an open-source study skill for your course folder. It grew out of TermFinale and keeps the `termfinale` skill name and `tf` command for compatibility.

## Install or update from the repository URL

Send this to a local agent with file and shell access.

> 帮我安装或更新 https://github.com/Shuai-Lin2006/RecallForge 这个复习插件

For installation agents, run one official command below. Avoid a full clone, a SKILL.md-only copy or --with-all. Report version, core_ready, pdf_ready and skipped_aliases. Open SKILL.md under the returned skill_path and continue with the learner’s goals.

- macOS / Linux · `script="$(curl -fsSL --connect-timeout 8 --max-time 30 https://raw.githubusercontent.com/Shuai-Lin2006/RecallForge/main/install-global.sh)" && sh -c "$script"`
- Windows PowerShell · `irm https://raw.githubusercontent.com/Shuai-Lin2006/RecallForge/main/install-global.ps1 -TimeoutSec 30 | iex`

After setup, attach your course notes and say “$termfinale guide me through revision” or “Make the lecture, exam, answer key and offline site from these files.”
