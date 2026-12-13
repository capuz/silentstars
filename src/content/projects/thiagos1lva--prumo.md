---
repo: "ThiagoS1lva/prumo"
name: "prumo"
description: "Chat do Claude, agy e Codex"
readmeQualityOk: true
url: "https://github.com/ThiagoS1lva/prumo"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-02T01:20:21Z"
lastCommitAt: "2026-12-13T19:18:05Z"
lastReleaseAt: "2026-12-02T19:21:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 54
maintainers: ["ThiagoS1lva"]
openGraphImageUrl: "https://opengraph.githubassets.com/d650e14fe9d89fd2e29b95cc1b02140c86ff44be274872409b3d9d52d65e30b6/ThiagoS1lva/prumo"
---

# Prumo

ADE minimalista em Rust (`eframe`/`egui`) para Windows. Reúne as conversas do **Claude Code**, **Antigravity**, **Codex** e **OpenCode** por projeto, com chat integrado e acompanhamento do ritmo (*pace*) das cotas de 5h e semanais.

Versão atual: **v0.30.1**. Veja [docs/PLANO.md](https://github.com/ThiagoS1lva/prumo/blob/HEAD/docs/PLANO.md) para arquitetura e decisões.

## Recursos

- **Sidebar por projeto:** busca (`Ctrl+F`), conversas fixadas, arquivamento, seleção múltipla (`Shift+Click` / `Ctrl+Click`) com exclusão em massa, ordem manual ou por atividade e indicadores de estado ao vivo (rodando, aguardando aprovação, concluído não lido).
- **Chat integrado (Claude, Antigravity, Codex e OpenCode):** usa os binários oficiais (`claude` via `stream-json`, `agy acp`, `codex app-server` e `opencode acp`), com múltiplos chats em paralelo, fila de mensagens, interrupção (`Esc`), aprovações inline, barra de contexto e aviso de alteração externa.
- **Imagens no chat:** cole com `Ctrl+V`, arraste arquivos sobre a conversa ou escolha pelo botão de clipe (PNG, JPEG, GIF e WebP), com miniaturas na transcrição e visualizador em tela cheia.
