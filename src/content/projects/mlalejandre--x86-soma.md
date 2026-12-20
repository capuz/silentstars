---
repo: "mlalejandre/x86-soma"
name: "x86-soma"
description: "Sistema Operativo SOMA PRE-BETA para x86, ARM, raspi"
readmeQualityOk: true
url: "https://github.com/mlalejandre/x86-soma"
language: "C"
languages: ["C", "C++"]
languagePcts: [58, 35]
stars: 12
forks: 3
openIssues: 4
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-19T21:04:18Z"
lastCommitAt: "2026-12-20T09:34:07Z"
lastReleaseAt: "2026-11-24T17:48:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 60
undervaluedScore: 44
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/24054aa87ed164bf079ba74c3123f6f8fd700c9e31569a00d4bbe19e5e14c5db/mlalejandre/x86-soma"
---

# 🧠 SOMA v0.3 pre-beta — AI-Native Operating System with the Horizonte desktop

SOMA (Sistema Operativo Multi-Agente) es un sistema operativo experimental de 64 bits para arquitecturas x86_64 y AArch64 desarrollado desde cero en C freestanding y ensamblador, sin Linux, sin glibc ni dependencias externas.

> **🍓 Primera versión que arranca en una Raspberry Pi 5 real.** Probada en placa: consola de texto y escritorio gráfico por HDMI a la resolución del monitor, teclado y ratón USB en los cuatro puertos y ventilador activo. También se puede probar sin placa en una Pi 5 emulada (QEMU `raspi5b`).

Diseñado desde el hardware como entorno nativo para agentes de Inteligencia Artificial, SOMA integra un escritorio gráfico TrueColor acelerado en Ring 0, multitarea multiventana, pila de red TCP/IP y almacenamiento persistente.

**Lo que llega de fuera no se analiza en el núcleo.** Las descargas, el TLS, las páginas web, el correo, YouTube, los canales de
noticias, el navegador, Python, C, JavaScript, el vídeo y el motor de IA local corren en **ring 3**, cada uno en su proceso y con
lo justo para trabajar (ver *Red: el núcleo no habla con Internet*).
