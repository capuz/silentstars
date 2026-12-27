---
repo: "PiratesIRC/Dispatcharr-EPG-Janitor-Plugin"
name: "Dispatcharr-EPG-Janitor-Plugin"
description: "A Dispatcharr plugin that scans channels with EPG assignments but missing program data. Identifies channels showing \"No Program Information Available\" in your TV guide. Features group filtering, CSV exports, and detailed analytics."
readmeQualityOk: true
url: "https://github.com/PiratesIRC/Dispatcharr-EPG-Janitor-Plugin"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 25
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-09-23T13:48:07Z"
lastCommitAt: "2026-12-27T14:44:27Z"
lastReleaseAt: "2026-04-12T18:34:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 85
undervaluedScore: 49
maintainers: ["PiratesIRC"]
openGraphImageUrl: "https://opengraph.githubassets.com/a419c640142f5974ad8689e52c072c1151a88b601ef2abb223bbb9411823815a/PiratesIRC/Dispatcharr-EPG-Janitor-Plugin"
fundingLinks: ["GITHUB:https://github.com/PiratesIRC"]
---

# Dispatcharr EPG Janitor Plugin

## Keep your Electronic Program Guide clean, accurate, and complete

> **Tip**
>
> **New to Dispatcharr plugins?** Start with the **[Dispatcharr Plugin Workflow guide](https://piratesirc.github.io/Dispatcharr-Plugin-Workflow/)**.
> It explains what each plugin and tool does, where they overlap, and what order to use them in.

## Warning: back up your database

Before installing or using this plugin, it is **highly recommended** that you
create a backup of your Dispatcharr database. This plugin modifies EPG
assignments on channels and can rename channels.

**[Click here for instructions on how to back up your database.](https://dispatcharr.github.io/Dispatcharr-Docs/troubleshooting/?h=backup#how-can-i-make-a-backup-of-the-database)**

## What it does

Dispatcharr can assign a programme guide to a channel, but nothing checks
whether that assignment actually works. EPG Janitor finds the channels where it
does not, and fixes them.
