---
repo: "williamslml/agentic-project-standard"
name: "agentic-project-standard"
description: "Project organization standard for AI coding agents: AGENTS.md, project structure, ADRs, docs and Git conventions, with curated tools (agent-skills, Ponytail, Archify, OpenAPI, release-please). A skill for Claude Code and Codex."
readmeQualityOk: true
url: "https://github.com/williamslml/agentic-project-standard"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [95]
topics: ["adr", "agent-skills", "agentic-coding", "agents-md", "ai-agents", "ai-coding", "ai-ready", "architecture-decision-records", "best-practices", "claude-code"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 9
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-10T02:23:19Z"
lastCommitAt: "2026-12-26T20:49:30Z"
lastReleaseAt: "2026-12-18T21:34:27Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 64
maintainers: ["williamslml", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ee116d8a93aaa733582dbfc1815b2bf8d5e78b7b8282ff0c9f5836443be1da7/williamslml/agentic-project-standard"
---

**Un estándar de organización para proyectos que se desarrollan con asistentes de IA.**

[Instalación](#instalación) · [Uso](#uso) · [Estándar](#estándar) · [Desarrollo](#desarrollo) · [English](https://github.com/williamslml/agentic-project-standard/blob/HEAD/docs/README.en.md)

---

## Instalación

Necesitas Claude Code o Codex, Git y Node.js.

En Claude Code:

```text
/plugin marketplace add williamslml/agentic-project-standard
/plugin install aps@agentic-project-standard
```

En Codex:

```bash
codex plugin marketplace add williamslml/agentic-project-standard
codex plugin add aps@agentic-project-standard
```

Después, en Codex, aprueba los filtros del plugin con `/hooks`.

## Uso

En la carpeta del proyecto, escribe `/aps:init`: el asistente te muestra el plan, te pregunta una vez y organiza el proyecto.
