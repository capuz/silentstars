---
repo: "albertomarturelo/sii"
name: "sii"
description: "TypeScript core + CLI + MCP server to automate routine interactions with Chile's tax authority (SII), for Claude Code and Claude Desktop. Unofficial."
readmeQualityOk: true
url: "https://github.com/albertomarturelo/sii"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["anthropic", "chile", "claude", "cli", "mcp", "model-context-protocol", "sii", "tax-automation", "taxes", "typescript"]
stars: 20
forks: 10
openIssues: 21
closedIssues: 111
watchers: 3
contributors: 3
recentReleases: 6
createdAt: "2026-06-27T20:35:52Z"
lastCommitAt: "2026-12-25T03:53:59Z"
lastReleaseAt: "2026-10-21T19:06:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 54
maintainers: ["albertomarturelo"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ea5d54c6d50f45626700d83c0830ee9e954c8b482cbee8b619f79b0f1c994eb/albertomarturelo/sii"
discussionCount: 4
---

# sii (TypeScript)

Núcleo TypeScript + CLI + servidor MCP para automatizar interacciones rutinarias
con el SII de Chile, para un usuario sobre su propio RUT y las empresas que está
autorizado a representar. Pensado para usarse en **Claude Code** y **Claude Desktop**,
y también para que un **agente** (un bot, un cron, un CI) opere la cuenta sin nadie al
teclado a través de la CLI ([Uso autónomo](#uso-autónomo-agentes-cron-ci)).

Reescritura desde cero en TypeScript del `sii-cli` (Python) ya probado: el
conocimiento del SII y los guardrails se **portan**; el código se escribe nuevo.

> ⚠️ **Herramienta no oficial.** Este proyecto **no está afiliado al SII ni
> respaldado por él**. Se entrega "tal cual" (ver [LICENSE](https://github.com/albertomarturelo/sii/blob/HEAD/LICENSE)), sin garantía
> de ningún tipo. Cada usuaria/o es responsable de cumplir los términos de servicio
> del SII y la legislación chilena. Automatiza el portal de un ente público: úsalo
> con criterio (la cuenta se bloquea tras intentos fallidos; nunca reintentar tras
> un bloqueo).
