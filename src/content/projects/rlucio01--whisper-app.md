---
repo: "rlucio01/whisper-app"
name: "whisper-app"
description: "App desktop de ditado por voz com IA — Tauri + React + Rust. Whisper.cpp local ou OpenAI cloud, LLM reformata com contexto do app em foco."
readmeQualityOk: true
url: "https://github.com/rlucio01/whisper-app"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [57, 34]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-16T13:27:52Z"
lastCommitAt: "2026-12-29T13:52:38Z"
lastReleaseAt: "2026-09-05T20:09:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 37
maintainers: ["rlucio01"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b275e4296ef6d537395f3b3f3de0a6d8153dd2d5fda393f66e7c7376a9cf89a/rlucio01/whisper-app"
---

Ditado por voz com IA para Windows, Linux e macOS. Segure um atalho, fale e solte: o texto
  sai reformatado e já colado no aplicativo em que você está.

---

## O que é

Você segura um atalho global (ex: `Ctrl+Windows`), fala, e solta. O áudio é
transcrito, passa por um LLM que corrige pontuação ou hesitações e adapta o
tom ao aplicativo onde você vai colar (chat casual, e-mail formal, editor de
código...), e o resultado é colado automaticamente onde seu cursor estava,
sem precisar copiar nada manualmente.

Todo o pipeline roda em segundo plano com consumo mínimo de recursos: o
processo fica em **menos de 7MB em idle** no gerenciador de tarefas,
bem abaixo de outros aplicativos de ditado que costumam ocupar centenas de
megabytes parados na bandeja do sistema.
