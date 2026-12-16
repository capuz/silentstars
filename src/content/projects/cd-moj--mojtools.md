---
repo: "cd-moj/mojtools"
name: "mojtools"
description: "MOJ tools to run, test and calibrate timelimits"
readmeQualityOk: true
url: "https://github.com/cd-moj/mojtools"
language: "Shell"
languages: ["Shell", "C++"]
languagePcts: [69, 27]
stars: 6
forks: 6
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2019-05-07T17:34:59Z"
lastCommitAt: "2026-12-16T14:42:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 87
undervaluedScore: 82
maintainers: ["bcribas", "alvesfonseca", "alexorozco-ifsul"]
openGraphImageUrl: "https://opengraph.githubassets.com/35fcd2c638e2c9b7c8eb64c1135bb8c90520cbeabbe3aaef0544b36da04ac1d8/cd-moj/mojtools"
---

# mojtools

Ferramentas de **julgamento** e de **enunciado** do MOJ, o juiz online do CD
(`moj.naquadah.com.br`). Tudo aqui é bash.

O mojtools roda em **dois lugares diferentes**, e isso explica a divisão do repositório:

| Metade | Onde roda | O que faz |
|---|---|---|
| **Julgamento** | em cada **máquina de juiz** | compila e executa código de aluno dentro de um sandbox, compara a saída, decide o veredito, mede o tempo-limite |
| **Enunciado e validação** | no **servidor web** | renderiza o enunciado, confere se o pacote está completo, gera o índice que o aluno consome |

Uma máquina de juiz precisa de dois repositórios apenas: o `judge` (o agente) e este. Ela **não**
precisa do `cdmoj`.

> **O formato do pacote de problema está documentado em `cdmoj/docs/PACOTE.md`.** Aquele documento é
> a referência (o que é cada arquivo, o que são orgs e coleções, o que são os metadados). Este aqui é
> o manual das **ferramentas**: o roteiro de montagem e o que cada comando faz.
