---
repo: "Blandskron/KronFlow"
name: "KronFlow"
description: "Flowkron · CRM inteligente para WhatsApp by BLANDSKRON. Conversaciones, seguimiento comercial y contexto para agentes de IA. Código abierto bajo Apache-2.0."
readmeQualityOk: true
url: "https://github.com/Blandskron/KronFlow"
homepage: "https://blandskron.github.io/KronFlow/"
language: "Python"
languages: ["Python"]
languagePcts: [74]
topics: ["ai-agents", "conversational-ai", "agentic-ai", "angular", "automation", "crm", "data-privacy", "django", "docker", "fastapi"]
stars: 17
forks: 4
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-07-24T01:20:33Z"
lastCommitAt: "2026-12-11T19:57:07Z"
lastReleaseAt: "2026-12-11T20:00:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 57
maintainers: ["Blandskron", "Theda7136"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f475e9b55de74baadef5bf9205da1837869b5b619649c023f30b80a1fc42084/Blandskron/KronFlow"
---

---

**KronFlow** (anteriormente *Flowkron*) es una plataforma CRM inteligente, modular y multi-tenant open source del ecosistema **BLANDSKRON**, diseñada para centralizar conversaciones de WhatsApp, gestionar contactos y oportunidades comerciales, operar propuestas tipadas de IA con contexto empresarial verificable (RAG) y gobernanza Human-in-the-Loop (HITL).

- **Multi-tenant schema-per-tenant:** cada empresa opera en su propio esquema PostgreSQL 18 aislado (`tenant_schema_v22`) con auditoría encadenada por hash, retención automática multi-tabla, tombstones post-restore y flujos ARCOP-B (`export` / `rectify` / `restrict` / `erase`).
- **Frontend Angular 21 Zoneless:** 100% `OnPush`, [KronFlow Design System v1](https://github.com/Blandskron/KronFlow/blob/HEAD/frontend/design-system/DESIGN_SYSTEM.md) neutro (claro/oscuro según el sistema, acento teal, Inter + JetBrains Mono) compartido por CRM y landing, estados de carga/vacío/error/permiso/sin conexión en cada pantalla, `0` violaciones axe WCAG 2.2 AA en 52 combinaciones ruta × tema y Lighthouse Desktop `100/100/100/100` en la landing ([informes](https://github.com/Blandskron/KronFlow/blob/HEAD/frontend/audit/FINAL_REPORT.md)).
