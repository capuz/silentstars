---
repo: "imbue-ai/default-workspace-template"
name: "default-workspace-template"
description: "A template for running a persistent instance of Claude Code"
readmeQualityOk: true
url: "https://github.com/imbue-ai/default-workspace-template"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [69, 28]
stars: 16
forks: 23
openIssues: 13
closedIssues: 8
watchers: 0
contributors: 20
recentReleases: 0
createdAt: "2026-04-05T23:37:11Z"
lastCommitAt: "2026-12-02T08:30:16Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 84
undervaluedScore: 57
maintainers: ["joshalbrecht", "mngr-changelog-consolidation[bot]", "weishi-imbue"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1bb4a678399bcc0151a8a82728bff45d7c16cf05f9bc23b0917f1d8c8625ed6/imbue-ai/default-workspace-template"
---

# Your workspace

This folder is your agent's home: everything it knows, everything it builds,
and the machinery that keeps it running.

## Creations

Broadly, in Imbue Studio you make "creations". These can be "code" (apps, skills, and
the services behind them) or "data" (documents, images, notes).

Imbue Studio makes this easier by defining some conventions for the common things
you'll want to make:

1. an "app" - something you can open as a tab and interact with
2. a "skill" - teaches your agent how to do work you care about. A skill that
   is automatically run on a schedule is called an "automation": a routine
   (see `routines/` and the Routines app; the weekly Caretaker is the
   built-in example)
3. some "data" - documents, images, notes, or data created by your apps and
   skills
4. some "customizations" - changes to any of the above. Everything in Imbue Studio
   can be modified by you!
