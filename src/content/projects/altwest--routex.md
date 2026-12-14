---
repo: "Altwest/routex"
name: "routex"
description: "Rule-based traffic routing for OpenWrt with sing-box / Tachyon Core (Rust), Zapret/Zapret2, ByeDPI, and LuCI UI"
readmeQualityOk: true
url: "https://github.com/Altwest/routex"
language: "ucode"
languages: ["ucode"]
languagePcts: [84]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-29T06:36:23Z"
lastCommitAt: "2026-12-14T19:49:13Z"
lastReleaseAt: "2026-12-12T18:36:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 47
maintainers: ["Altwest"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1476333439/f8b64aeb-442f-4f40-9467-aab63fbcf716"
---

---

## О проекте

**RouteX** — независимое продолжение и полный ребрендинг проекта **Trafira** (ранее развивавшегося в репозитории `petrouspetr-pixel/trafira`, форка Forkop) для роутеров на базе **OpenWrt**.

Проект объединяет политическую маршрутизацию на уровне `nftables` с выбором ядра (**`sing-box`** или **`Tachyon Core`**) и провайдерами DPI-обхода (`zapret`, `zapret2`, `ByeDPI`), управлением подписками, серверными inbound-подключениями, DNS-резервированием и единым веб-интерфейсом LuCI.

> **Note**
>
> Все внутренние пакеты, конфигурация, CLI-утилиты, nftables-таблицы, переменные окружения, сервис `init.d` и интерфейс LuCI полностью переведены на пространство имён **RouteX** (`routex`).

---

## Выбор ядра: sing-box или Tachyon Core

Начиная с версии **3.2.3**, при установке через `install.sh` и прямо в веб-интерфейсе LuCI (**Сервисы → RouteX → Компоненты / Настройки**) доступен выбор между классическим **`sing-box`** и лёгким нативным Rust-ядром **`Tachyon Core`** ([`Dushnilin/tachyon-core`](https://github.com/Dushnilin/tachyon-core)).
