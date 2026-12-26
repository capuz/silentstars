---
repo: "emersinrp/qa-expert-agent"
name: "qa-expert-agent"
description: "Agente qa-expert para opencode — especialista em estratégia de testes, E2E, contratos, mobile, acessibilidade e performance (Playwright, Cypress, Selenium, k6, Locust, JMeter, Pact, axe-core, XCUITest, Detox, Maestro)."
readmeQualityOk: true
url: "https://github.com/emersinrp/qa-expert-agent"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [80, 20]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-07-07T20:58:46Z"
lastCommitAt: "2026-12-26T20:39:45Z"
lastReleaseAt: "2026-12-26T20:41:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 55
undervaluedScore: 23
maintainers: ["emersinrp"]
openGraphImageUrl: "https://opengraph.githubassets.com/7eea21963a43f84da370f0ee7e021b74c4f9eacd736fec3640406e7be0e5fe9b/emersinrp/qa-expert-agent"
---

# qa-expert-agent

Agente **`qa-expert`** de Quality Engineering — cobre estratégia de testes, E2E, contratos, mobile, acessibilidade, performance **e execução em device farms na nuvem**. Nasceu no [opencode](https://opencode.ai) e roda também em **Claude Code, Cursor, GitHub Copilot e Codex**: o corpo do agente e as 12 skills são portáveis — muda só o frontmatter e a pasta de instalação.

> Arquitetura é o teto. Qualidade é a base. Sem base, o teto cai.

## Por que este agente existe

Subagentes genéricos tendem a "improvisar" quando a tarefa é teste: misturam Playwright em projeto Cypress, escrevem `setTimeout` em vez de auto-wait, mascaram flaky com `retries: 3`. O `qa-expert` foi desenhado contra isso: ele **inspecta antes de agir**, respeita a stack que já existe no projeto e segue skills com checklists reais (não vibes).

## O que ele cobre

O `qa-expert` faz o **skill routing** — lê o contexto (`package.json`, `pubspec.yaml`, `pom.xml`, CI, folder de testes, padrão de seletores) e carrega automaticamente a skill certa:
