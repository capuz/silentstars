---
repo: "anoane/anemone"
name: "anemone"
description: "Native C11/CUDA DeepSeek-V4.1-Flash-1017 inference engine (Alpha)"
readmeQualityOk: true
url: "https://github.com/anoane/anemone"
language: "C"
languages: ["C"]
languagePcts: [69]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-06T22:32:37Z"
lastCommitAt: "2026-12-12T21:25:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 18
maintainers: ["anoane"]
openGraphImageUrl: "https://opengraph.githubassets.com/87bb754fc693cf70b87ad8e2717ca806075f37e2ff5718c9af582473119c94f4/anoane/anemone"
---

# Anemone v0.0.12-beta

SPDX-License-Identifier: AGPL-3.0-or-later

Anemone is a native C11/CUDA inference engine for DeepSeek-V4.1-Flash-1017.
Copyright (C) 2026 Fabiano Anemone <fabiano.anemone@gmail.com>.

**Beta software:** This project is experimental and may still contain bugs.
It is developed with careful coding practices, sanitizers in debug/test builds,
and many test cases.

Features include **experimental vision support** for PNG, JPEG (progressive too), WebP, GIF and BMP image inputs, up
to 256 images a request, and an included [pi.dev configuration template](https://github.com/anoane/anemone/blob/HEAD/docs/USAGE.md#67-pi-configuration).
Vision execution and quality qualification remain incomplete; the original exact
recipe is text-only. See the [user manual](https://github.com/anoane/anemone/blob/HEAD/docs/USAGE.md) for input and profile limits.
