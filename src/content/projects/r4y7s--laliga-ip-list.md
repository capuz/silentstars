---
repo: "r4y7s/laliga-ip-list"
name: "laliga-ip-list"
description: "LaLiga lista-blanca / LaLiga whitelist"
readmeQualityOk: true
url: "https://github.com/r4y7s/laliga-ip-list"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 24
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-04-08T07:16:40Z"
lastCommitAt: "2026-12-16T09:12:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 63
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/669bd67fabba8203192e6485f5e8b1d41af1763f801a6af3351a84406a3098a3/r4y7s/laliga-ip-list"
---

# 🛡️ laliga-ip-list

## 🇪🇸 Descripción

Este repositorio mantiene una lista blanca de **IPs legítimas** afectadas por los
**bloqueos judiciales impuestos en España por LaLiga** como parte de su lucha
contra la piratería, según los datos públicos de
[hayahora.futbol](https://hayahora.futbol/).

### 📄 ¿Qué contiene?

**`laliga_ip_list.txt`** — histórico **acumulado** de IPs legítimas que han sido
bloqueadas de forma colateral en algún momento durante las retransmisiones de
partidos en España, afectando servicios como:

- RAE (Real Academia Española)
- Universidades y centros de investigación
- Medios de comunicación
- Sitios de patrocinadores y clubes

> ⚠️ Es un acumulado histórico, **no** la lista de lo que está bloqueado en este
> instante. Una IP permanece en el fichero aunque el bloqueo ya se haya
> levantado. Para el estado en tiempo real, consulta directamente
> [blocked-any.txt](https://hayahora.futbol/estado/blocked-any.txt) y los
> ficheros por operador en el origen.

**`laliga_status.json`** — indica si hay un bloqueo activo en curso:
