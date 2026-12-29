---
repo: "Cockatrice/Webatrice"
name: "Webatrice"
description: "Cockatrice web client — React/TypeScript SPA over WebSocket to Servatrice"
readmeQualityOk: true
url: "https://github.com/Cockatrice/Webatrice"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 5
forks: 1
openIssues: 7
closedIssues: 2
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-05-08T03:02:08Z"
lastCommitAt: "2026-12-29T08:07:21Z"
lastReleaseAt: "2026-05-27T02:15:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 52
maintainers: ["SwitchOCE", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/df0ebe48863fab99520a957f76dd197da89c815b6025f25cdbac36ced3ff91da/Cockatrice/Webatrice"
---

# Webatrice

The Cockatrice web client — a React/TypeScript SPA that connects to a Servatrice server over a WebSocket.

## Application Architecture

See [architecture/](https://github.com/Cockatrice/Webatrice/blob/HEAD/architecture/) for the full diagrams and rendering commands. The contributor guides cover [WebSocket transport](https://github.com/Cockatrice/Webatrice/blob/HEAD/.github/instructions/sockatrice-transport.instructions.md), [Redux state](https://github.com/Cockatrice/Webatrice/blob/HEAD/.github/instructions/webatrice-store.instructions.md) and [testing](https://github.com/Cockatrice/Webatrice/blob/HEAD/.github/instructions/webatrice-testing.instructions.md).

## Stack

React 19 + TypeScript, built with [Vite](https://vite.dev/) 8. State via Redux Toolkit, UI via MUI v9, tests via Vitest. Sockatrice generates the protobuf bindings and exports them from `@cockatrice/sockatrice/generated`.

## Prerequisites

- For development, use Node.js 24.24.0 and npm 11.21.3. The core APIs of Sockatrice and Datatrice support Node.js 20.19.0 and later. Sockatrice’s optional testing helpers require Vitest `^5.1.2`, which does not support Node.js 20.
