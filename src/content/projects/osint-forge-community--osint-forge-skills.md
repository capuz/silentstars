---
repo: "OSINT-Forge-Community/osint-forge-skills"
name: "osint-forge-skills"
description: "⚒️ 16 open-source OSINT and digital forensics skills for AI agents. Investigate sources, verify evidence and generate cited reports with offline Python tools and a local MCP server. Supports Claude Code, Codex, OpenCode and Gemini CLI."
readmeQualityOk: true
url: "https://github.com/OSINT-Forge-Community/osint-forge-skills"
homepage: "https://skills.osint-forge.com/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-skills", "ai-agents", "claude-code", "codex", "digital-forensics", "gemini-cli", "investigation", "opencode", "osint", "python"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-10-13T17:03:27Z"
lastCommitAt: "2026-12-14T09:47:14Z"
lastReleaseAt: "2026-12-14T08:23:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 40
maintainers: ["Azouriss"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1417551543/471e416c-098e-43c1-a03d-d94e87ca39b1"
---

16 open-source OSINT and forensic skills for Claude Code, Codex, OpenCode and Gemini CLI.

## Quick start

**Linux or WSL with Git and Python 3.11+.** Once downloaded, the demo runs offline without an account, model or extra packages.

```bash
git clone https://github.com/OSINT-Forge-Community/osint-forge-skills.git
cd osint-forge-skills
mkdir -p cases && python3 examples/public_imports_demo.py --out cases/demo
```

Look for `"status": "passed"` and `"citations": 3`. Open
**`cases/demo/case/reports/report.en.html`** and type `opening` in **Search this case**.
You'll find the subtitle “The opening remains a plan.” and the claim that cites it.

```powershell
git clone https://github.com/OSINT-Forge-Community/osint-forge-skills.git
Set-Location osint-forge-skills
New-Item -ItemType Directory -Force .\cases | Out-Null
py -3 examples/public_imports_demo.py --out .\cases\demo
```

Already have the files? In the folder containing `examples/`, skip the first
two lines for your shell. For a second run, use `cases/demo-2` as the output path.
[ZIP layout and setup help](https://github.com/OSINT-Forge-Community/osint-forge-skills/blob/HEAD/docs/demarrage.md#first-run-help).
