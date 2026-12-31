---
repo: "begoon/rapira"
name: "rapira"
description: "Rapira programming language / Язык программирования Рапира"
readmeQualityOk: true
url: "https://github.com/begoon/rapira"
homepage: "https://rapira-lang.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 59
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-24T08:15:49Z"
lastCommitAt: "2026-12-31T11:26:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 21
maintainers: ["begoon"]
openGraphImageUrl: "https://opengraph.githubassets.com/17a85a7b89997f14195bfe319b159c99bb7f05e3fd266d797b6bdc5e421f4aa5/begoon/rapira"
---

# Rapira

A TypeScript / Bun interpreter for **РАПИРА** — the Soviet educational programming language designed in the early 1980s under G. A. Zvenigorodsky as part of the *Школьница* (Shkolnitsa) school computing system for the Агат (Agat) microcomputer.

> **▶ Try it in your browser: <https://rapira-lang.org>**

> **▶ Run it from your terminal:** `npx rapira factorial.rap`

```rapira
ФУНК ФАКТ (Н);
   ИМЕНА: Р;
   1 -> Р;
   ДЛЯ И ОТ 1 ДО Н ::
      Р * И -> Р
   ВСЕ
РЕЗ: Р
КНЦ;

ДЛЯ Н ОТ 0 ДО 6 ::
   ? "ФАКТ(", Н, ") = ", ФАКТ(Н)
ВСЕ;
```

## Overview

The interpreter follows the 1985 description of the language: Russian keywords, case-insensitive names, tuples `< >`, sets `<* *>` and records `<¤ ¤>`, procedures with input, output and in-out parameters, and functions that end with `РЕЗ:`. [`SPEC.md`](https://github.com/begoon/rapira/blob/HEAD/SPEC.md) lists what is supported and where it differs from the original.

You can use it in two ways:
