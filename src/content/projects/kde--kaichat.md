---
repo: "KDE/kaichat"
name: "kaichat"
description: "Chat interface for AI models such as ollama"
readmeQualityOk: true
url: "https://github.com/KDE/kaichat"
homepage: "https://invent.kde.org/utilities/kaichat"
language: "C++"
languages: ["C++"]
languagePcts: [89]
stars: 20
forks: 2
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 8
recentReleases: 0
createdAt: "2025-05-12T09:57:06Z"
lastCommitAt: "2026-12-28T07:56:53Z"
status: "thriving"
tags: ["funded"]
healthScore: 80
undervaluedScore: 60
maintainers: ["Montel"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e616b9fcd505766141f07c41da50ff67ca8ea997fc1fa4b937ba595649dd257/KDE/kaichat"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# KAIChat

An application that lets you chat with AI language models, either running locally
with Ollama or provided by an online AI service.

## Overview

KAIChat is a KDE desktop client for large language models. It keeps your
conversations in a local database, so chats survive restarts and can be searched,
archived, imported and exported.

The AI back-ends themselves are not implemented in this repository: they come from
the `textautogeneratetext` library of [ktextaddons](https://invent.kde.org/libraries/ktextaddons),
which KAIChat wraps into a regular KXmlGui application. KAIChat adds the main window,
the menus and actions, the import/export jobs, the command-line and D-Bus interfaces,
a System Settings module and a few plugins.
