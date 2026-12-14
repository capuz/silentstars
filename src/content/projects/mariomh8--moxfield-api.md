---
repo: "MarioMH8/moxfield-api"
name: "moxfield-api"
description: "A JavaScript library for https://moxfield.com written in TypeScript."
readmeQualityOk: true
url: "https://github.com/MarioMH8/moxfield-api"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["bun", "magic-the-gathering", "moxfield", "mtg", "typescript"]
stars: 22
forks: 6
openIssues: 155
closedIssues: 27
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-04-15T07:46:40Z"
lastCommitAt: "2026-12-14T19:49:36Z"
lastReleaseAt: "2025-05-29T15:11:45Z"
status: "thriving"
tags: ["hidden_gem", "under_pressure"]
healthScore: 77
undervaluedScore: 55
maintainers: ["renovate[bot]", "MarioMH8", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/966620295/f137e160-f014-421d-8a10-ac58bd3e9094"
discussionCount: 1
---

moxfield-api

  A JavaScript library for <a href='https://moxfield.com' target='_blank'>moxfield.com</a> written in TypeScript.

## Table of Contents

- [Installation](#installation)
- [Authenticated sessions](#authenticated-sessions)
- [Documentation](#documentation)
    - [Decklist](#decklist)
        - [`findById(id: string): Promise<DeckListType>`](#findbyidid-string-promisedecklisttype)
        - [`export(idOrUrl: string, format: DeckExportFormat): Promise<string>`](#exportidorl-string-format-deckexportformat-promisestring)
        - [`comments(idOrUrl: string, options?: DeckCommentsOptions): Promise<DeckCommentsType>`](#commentsidorl-string-options-deckcommentsoptions-promisedeckcommentstype)
        - [`replies(commentId: string, options?: DeckCommentRepliesOptions): Promise<DeckCommentsType>`](#repliescommentid-string-options-deckcommentrepliesoptions-promisedeckcommentstype)
        - [`history(idOrUrl: string, options?: DeckHistoryOptions): Promise<DeckHistoryType>`](#historyidorl-string-options-deckhistoryoptions-promisedeckhistorytype)
        - [`filter(idOrUrl: string, query: string): Promise<string[]>`](#filteridorl-string-query-string-promisestring)
        -…
