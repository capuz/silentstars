---
repo: "icantcodefyi/openui-javafx"
name: "openui-javafx"
description: "Native JavaFX renderer for OpenUI Lang: streams LLM answers into real desktop controls. 82/82 components, 59/59 + 12/12 official conformance."
readmeQualityOk: true
url: "https://github.com/icantcodefyi/openui-javafx"
language: "Java"
languages: ["Java"]
languagePcts: [96]
stars: 58
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-12T08:17:05Z"
lastCommitAt: "2026-12-17T22:54:08Z"
lastReleaseAt: "2026-12-17T22:19:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 35
maintainers: ["icantcodefyi"]
openGraphImageUrl: "https://opengraph.githubassets.com/be9ca862d884aeb8c20d99162adc534087fb9086984c1b485e95339396bbb1a8/icantcodefyi/openui-javafx"
---

OpenUI/FX renders streaming [OpenUI Lang](https://github.com/thesysdev/openui) as native JavaFX controls, so you can fill out a form while the model is still writing it.

[Watch the demo (84 s)](https://youtu.be/ijBRuiuPQaE)

*The field keeps focus, the caret and the selection as each chunk arrives. The cabin choice stays put as the fares load.*

## Run the Playground

Download the [latest release](https://github.com/icantcodefyi/openui-javafx/releases) for macOS (Apple silicon), Windows x64 or Linux x64.

To run from source, use JDK 17 and a desktop session. Gradle downloads JavaFX 21.0.6 and the parser on the first build.

```sh
git clone https://github.com/icantcodefyi/openui-javafx.git
cd openui-javafx && ./gradlew :examples:run
```

Open **Replay** and choose the [flight booking form](https://github.com/icantcodefyi/openui-javafx/blob/HEAD/docs/02-flight-booking.png). No API key is required. See [Playground modes](#playground-modes) for more ways to try it.

## What it looks like in code

This shorter version shows three fares and asks for the passenger’s name.
