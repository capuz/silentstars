---
repo: "professorpalmer/marionette"
name: "marionette"
description: "Marionette: an agentic harness built on top of Puppetmaster durable state architecture."
readmeQualityOk: true
url: "https://github.com/professorpalmer/marionette"
homepage: "https://professorpalmer.github.io/marionette/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [67, 29]
stars: 31
forks: 5
openIssues: 0
closedIssues: 21
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-07-03T07:06:14Z"
lastCommitAt: "2026-12-08T18:03:49Z"
lastReleaseAt: "2026-07-04T15:51:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 45
maintainers: ["professorpalmer"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1287982437/494d6ef0-c2bc-41dc-94a9-a6b5d492dc39"
---

# Marionette

Desktop coding harness. Any model drives, Puppetmaster does the work.
Paste one API key and you got the whole thing: chat pilot, workers, swarms, flows.
No Cursor, Claude Code, or Codex CLI needed.
It makes $0 off your tokens, so its whole job is spending fewer of them, and it shows you the receipts.

[Watch the demo on the site](https://professorpalmer.github.io/marionette/).

Current release: **v0.9.705**. Still pre-1.0 on purpose.
Puppetmaster is the bundled kernel, not a second thing to set up: `puppetmaster-ai==1.53.3` gets pinned into the venv for you.

## Quick start

macOS / Linux:

```bash
curl -fsSL https://professorpalmer.github.io/marionette/install.sh | bash
```

Windows (PowerShell):

```powershell
irm https://professorpalmer.github.io/marionette/install.ps1 | iex
```

Then:

```bash
marionette
```

1. Settings > API keys. Paste any full stack key: OpenRouter, Anthropic, OpenAI, Gemini, Bedrock, Codex OAuth, OpenCode Go, etc.
2. Open a project folder.
3. Ask it something real. Pilot and workers both run on that one key.
