---
repo: "sheetmusic4j/sheetmusic4j"
name: "sheetmusic4j"
description: "Java(FX) library for sheet music"
readmeQualityOk: true
url: "https://github.com/sheetmusic4j/sheetmusic4j"
homepage: "https://sheetmusic4j.com"
language: "Java"
languages: ["Java"]
languagePcts: [94]
stars: 27
forks: 4
openIssues: 3
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-07-19T06:53:44Z"
lastCommitAt: "2026-12-20T14:52:01Z"
lastReleaseAt: "2026-10-21T08:40:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: ["FDelporte", "Frozen-210"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2b98d6a89bf5405f8814191028141fc27273c0609180f530c3195e94c7589d6/sheetmusic4j/sheetmusic4j"
discussionCount: 0
---

# Sheetmusic4J :: A Java (FX) library for rendering and interacting with sheet music.

Further technical information about this project can be found on [sheetmusic4j.com](https://sheetmusic4j.com).

Sheetmusic4J requires **Java 21** or higher.

## Modules

| Module      | Description                                                                                                                                                     | JavaFX dependency |
|-------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------|
| `core`      | Core music data model (`Score`, `Part`, `Measure`, `Note`, `Chord`, `Rest`, `Clef`, `KeySignature`, `TimeSignature`) plus MusicXML, MIDI, ABC, and LilyPond import/export | No                |
| `engraving` | Framework-agnostic layout engine that turns a `Score` into a positioned `LayoutResult` (staves, measures, glyph placements)                                     | No                |
