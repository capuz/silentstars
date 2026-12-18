---
repo: "OpenMacroBoard/StreamDeckSharp"
name: "StreamDeckSharp"
description: "A simple .NET wrapper for Stream Deck"
readmeQualityOk: true
url: "https://github.com/OpenMacroBoard/StreamDeckSharp"
language: "C#"
languages: ["C#"]
languagePcts: [96]
topics: ["csharp", "stream-deck", "dotnet", "api", "streamdeck", "elgato", "hid", "hacktoberfest"]
stars: 398
forks: 56
openIssues: 10
closedIssues: 52
watchers: 24
contributors: 5
recentReleases: 0
createdAt: "2017-06-28T22:14:55Z"
lastCommitAt: "2026-12-18T15:07:33Z"
lastReleaseAt: "2021-09-24T13:05:16Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 80
undervaluedScore: 32
maintainers: ["wischi-chr", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/708f97dfe922fc13c0d1f7c16bf678c29df27a3701fd19049445841b9155a8bd/OpenMacroBoard/StreamDeckSharp"
---

-----------------

**StreamDeckSharp is a simple (unofficial) library (.NET 10+) for the [Elgato Stream Deck](https://www.elgato.com/en/gaming/stream-deck) family**

First things first, StreamDeckSharp is not official software by Elgato, nor is it endorsed by them.

StreamDeckSharp is a device provider implementation for [`OpenMacroBoard.SDK`](https://github.com/OpenMacroBoard/StreamDeckSharp/blob/HEAD/src/OpenMacroBoard.SDK).
The SDK itself is device-neutral: it defines the common types for macro boards, and other boards can be supported by writing a provider for it.
Both live in this repository, see [What is in this repository](#what-is-in-this-repository).

## AI Disclosure

I recently started to use AI to help me maintain this project.
For more about that, see [AI-DISCLOSURE.md](https://github.com/OpenMacroBoard/StreamDeckSharp/blob/HEAD/AI-DISCLOSURE.md).

## Quick Start

Create a new console project in Visual Studio (.NET 10+), add [`OpenMacroBoard.SDK`](https://www.nuget.org/packages/OpenMacroBoard.SDK/) as a reference and at least one device provider.

In this example we use
