---
repo: "DGatoM/DG-Claw"
name: "DG-Claw"
description: "DG Claw: instalador, painel com chat e agentes de IA em containers, no seu servidor."
readmeQualityOk: true
url: "https://github.com/DGatoM/DG-Claw"
language: "JavaScript"
languages: ["JavaScript", "Shell"]
languagePcts: [45, 21]
stars: 62
forks: 13
openIssues: 33
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 8
createdAt: "2026-10-17T09:27:31Z"
lastCommitAt: "2026-12-29T14:02:19Z"
lastReleaseAt: "2026-12-23T16:01:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 32
maintainers: ["DGatoM", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e8812b20f6992eb1fd59e4684f33ee66ad480c0fd33a3908d126c5829a35b67/DGatoM/DG-Claw"
---

## O que é

O DG Claw instala num servidor Linux seu um painel web com login e chat, um agente de sistema (o
**Admin**) e a infraestrutura para rodar **agentes de trabalho**, cada um no próprio container, com a
própria casa de arquivos e o próprio cofre de chaves. Você cria os agentes conversando com o Admin, que
também cuida da máquina.

Os agentes usam o Claude Code ou o Codex, com a sua assinatura, então não há chave de API de modelo para
gerenciar. O projeto é para quem quer agentes de IA próprios e isolados entre si, sem montar a
infraestrutura na mão.

## Instalação

Precisa de uma VPS Ubuntu 24.04 ou 22.04, com acesso root, 2 GB de RAM, 15 GB livres, portas 80 e 443
disponíveis e o Claude Code ou o Codex já logado no servidor. O instalador mostra cada etapa em
português e pode ser executado de novo sem estragar nada. Ao terminar, ele entrega o endereço do painel e
um link de primeiro acesso (uso único, 30 minutos), onde você cadastra a senha no navegador.
