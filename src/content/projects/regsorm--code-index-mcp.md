---
repo: "Regsorm/code-index-mcp"
name: "code-index-mcp"
description: "Code search for AI agents: 32 MCP tools, SQLite index, single binary with no dependencies. Parses 1C:Enterprise exports from Configurator and EDT; a configuration of 88 thousand files is indexed in 6 minutes, and query response time is 10 ms. Code index MCP server: tree-sitter AST for 14 languages, 20 universal tools + 12 for 1C/BSL."
originalDescription: "Поиск по коду для ИИ-агентов: 32 инструмента MCP, индекс на SQLite, один бинарник без зависимостей. Разбирает выгрузки 1С:Предприятие — Конфигуратор и EDT; конфигурация на 88 тыс. файлов индексируется за 6 минут, ответ на запрос — 10 мс. Code index MCP server: tree-sitter AST for 14 languages, 20 universal tools + 12 for 1C/BSL."
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/Regsorm/code-index-mcp"
homepage: "https://infostart.ru/1c/tools/2677918/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["1c-enterprise", "ast", "bsl", "code-index", "code-search", "developer-tools", "mcp", "model-context-protocol", "onescript", "rust"]
stars: 186
forks: 24
openIssues: 6
closedIssues: 61
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-03-28T19:25:56Z"
lastCommitAt: "2026-12-17T05:26:32Z"
lastReleaseAt: "2026-04-17T11:00:39Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 36
maintainers: ["regsorm-lab", "AleChief", "Regsorm"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6611618bb938454c347bc944914b574df3cb5e583dc7ef76ebe8ac2b2c4072e/Regsorm/code-index-mcp"
discussionCount: 1
---

---

# code-index-mcp

**Code search for AI agents. One binary, SQLite index, responses in milliseconds.
Parses 1C:Enterprise 8.3 exports, both from Configurator and from 1C:EDT.**

[Full guide](https://github.com/Regsorm/code-index-mcp/blob/HEAD/README_RU.md) · [English](https://github.com/Regsorm/code-index-mcp/blob/HEAD/README_EN.md) · [Documentation](https://github.com/Regsorm/code-index-mcp/blob/HEAD/docs/) · [Changelog](https://github.com/Regsorm/code-index-mcp/blob/HEAD/CHANGELOG.md)

Exports with Unicode file names in NFC and NFD are supported; restoring data from an old index requires a rebuild (data version 6).

---

## Installation

### Windows — in one command

```powershell
irm https://raw.githubusercontent.com/Regsorm/code-index-mcp/main/install.ps1 | iex
```

Downloads the latest release to `C:\tools\code-index`, saves the folder path in an environment variable, creates a settings file template, and prints a ready-made block for `.mcp.json`.

With parameters (install folder, source folder, autostart at system logon):
