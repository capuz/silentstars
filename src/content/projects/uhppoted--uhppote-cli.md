---
repo: "uhppoted/uhppote-cli"
name: "uhppote-cli"
description: "Go CLI for the UHPPOTE UT0311 TCP/IP access controller boards"
readmeQualityOk: true
url: "https://github.com/uhppoted/uhppote-cli"
homepage: "https://codeberg.org/uhppoted/uhppoted-cli"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["uhppote", "access-control"]
stars: 8
forks: 6
openIssues: 3
closedIssues: 12
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2020-02-28T20:09:29Z"
lastCommitAt: "2026-12-08T17:59:23Z"
lastReleaseAt: "2021-02-17T19:46:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 79
undervaluedScore: 55
maintainers: ["twystd"]
openGraphImageUrl: "https://opengraph.githubassets.com/d4d564a851edb19badda6efaacc214fa2f122cb8eb9f2e499f3640751a3ef020/uhppoted/uhppote-cli"
---

_The primary repository for this project is hosted on codeberg: https://codeberg.org/uhppoted/uhppoted-cli_

_The [github repository](https://github.com/uhppoted/uhppote-cli) will be kept up to date and maintained as a courtesy and for archival
releases but please use _codeberg_ for reporting issues, etc._

# uhppoted-cli

CLI for the *UHPPOTE UT0311-L0x* TCP/IP Wiegand access control boards. 

Supported operating systems:
- Linux
- MacOS
- Windows
- RaspberryPi (ARM/ARM7/ARM6)

## Raison d'être

The CLI provides a cross-platform set of command-line functions that allow direct interaction with a UHPPOTE access controller,
as well as facilitating scripting for automation of routine tasks e.g. synchronizing controller system time across daylight 
savings changes.

## Release Notes

### Current Release

## [0.9.1](https://codeberg.org/uhppoted/uhppoted-cli/releases/tag/v0.9.1) - 2026-10-07

1. Migrated from _github_ to _codeberg_.
2. Updated to Go 1.27.
3. Added `set-firstcard` command to set the _first card_ swipe configuration.
3. Added (optional) _first card_ permissions to _put-card_.
4. _get-card_ and _get-cards_ display '-' for no PIN and no firstcard privileges.
