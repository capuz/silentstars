---
repo: "muneeb12011/zuvo"
name: "zuvo"
description: "An AI agent that runs your Windows PC like a careful human operator. It reads the screen, acts in real apps, and proves each step worked before reporting done. Rehearses risky actions in a sandbox, blocks prompt injection, keeps an undo trail, and switches between Claude, GPT, Gemini and others when one fails. Public beta."
readmeQualityOk: true
url: "https://github.com/muneeb12011/zuvo"
language: "Python"
languages: ["Python"]
languagePcts: [78]
topics: ["ai-agents", "desktop-automation", "electron", "mcp", "ollama", "python", "voice-assistant", "windows-10", "windows-11", "local-llm"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 6
createdAt: "2026-10-26T17:46:07Z"
lastCommitAt: "2026-12-18T22:22:38Z"
lastReleaseAt: "2026-12-18T20:19:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 40
maintainers: ["muneeb12011"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1434732349/ceefd278-3573-4184-b57b-7b344fb96316"
discussionCount: 1
---

# Zuvo

**A voice-first desktop agent that operates your Windows PC, checks its own work, and shows you proof.**

English, Urdu and Roman Urdu · Local-first · Bring your own model

[Download](https://github.com/muneeb12011/zuvo/releases/latest) ·
[User guide](https://github.com/muneeb12011/zuvo/blob/HEAD/GUIDE.md) ·
[Architecture](https://github.com/muneeb12011/zuvo/blob/HEAD/docs/engineering/OVERVIEW.md) ·
[Security](https://github.com/muneeb12011/zuvo/blob/HEAD/SECURITY.md) ·
[Privacy](https://github.com/muneeb12011/zuvo/blob/HEAD/PRIVACY.md) ·
[Changelog](https://github.com/muneeb12011/zuvo/blob/HEAD/CHANGELOG.md)

---

## Overview

Zuvo is an agent that works on the desktop the way a person does. It uses real applications through UI Automation,
OCR and Chrome, plus the file system and shell. On top of that it adds the guarantees a person can't give at scale:
every risky action needs approval, every claim of "done" is checked by an independent verifier, and every change
lands in an undo journal.

It is built for real work, not demos:
