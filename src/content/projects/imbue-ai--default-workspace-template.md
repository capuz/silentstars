---
repo: "imbue-ai/default-workspace-template"
name: "default-workspace-template"
description: "A template for running a persistent instance of Claude Code"
readmeQualityOk: true
url: "https://github.com/imbue-ai/default-workspace-template"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [72, 26]
stars: 17
forks: 26
openIssues: 17
closedIssues: 8
watchers: 0
contributors: 21
recentReleases: 0
createdAt: "2026-04-05T23:37:11Z"
lastCommitAt: "2026-12-13T19:11:37Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 83
undervaluedScore: 57
maintainers: ["joshalbrecht", "trisiak", "mngr-changelog-consolidation[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0230f8501dada9175afbfc860a36fb2eee69773f5b69f4f87185389e649d60ce/imbue-ai/default-workspace-template"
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
   (see `routines/` and the Routines app; the nightly Caretaker is the
   built-in example)
3. some "data" - documents, images, notes, or data created by your apps and
   skills
4. some "customizations" - changes to any of the above. Everything in Imbue Studio
   can be modified by you!
