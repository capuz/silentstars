---
repo: "alucryd/oxyromon"
name: "oxyromon"
description: "Rusty ROM OrgaNizer"
readmeQualityOk: true
url: "https://github.com/alucryd/oxyromon"
homepage: "https://alucryd.github.io/oxyromon/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["emulation", "no-intro", "redump", "1g1r", "batocera", "chd", "cli", "dat-files", "emulationstation", "mcp-server"]
stars: 218
forks: 21
openIssues: 19
closedIssues: 189
watchers: 7
contributors: 15
recentReleases: 0
createdAt: "2020-06-22T09:51:20Z"
lastCommitAt: "2026-12-24T10:50:41Z"
lastReleaseAt: "2021-04-20T07:48:20Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 98
undervaluedScore: 42
maintainers: ["alucryd", "Davey-Hughes", "glados-personal[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3c5236c34ef73ba93e7a246710c328af019abaedcecb4dce80cf61168b18291/alucryd/oxyromon"
fundingLinks: ["GITHUB:https://github.com/alucryd"]
discussionCount: 2
---

oxyROMon is a cross-platform, opinionated ROM organizer written in Rust.
It checks ROM files against known-good Logiqx DAT files, imports them into a tidy directory tree, and sorts them by region, in one-game-one-ROM (1G1R) mode, or both.

It is designed with archiving in mind, so it only keeps original and lossless formats.
It can still export to popular lossy formats, leaving your lossless files untouched.
Console and computer systems use No-Intro or Redump DATs, and arcade systems (work in progress) use MAME or FBNeo DATs.

Every format is handled in-process, so oxyROMon needs no external tool.

oxyROMon comes in three flavors, all driving the same code and the same database:

- **A command-line tool**, the core of the project.
- **A web UI**, served by `oxyromon server`, also available as a desktop app.
- **A Model Context Protocol (MCP) server**, so an AI assistant can explore and maintain your library.

## Quick start

A system is created from a Logiqx DAT file:
