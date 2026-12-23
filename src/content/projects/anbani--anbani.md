---
repo: "anbani/anbani"
name: "anbani"
description: "Georgian alphabet and language toolkit for JavaScript, Python and Rust: script conversion, transliteration, numbers, spelling, morphology and TextArt"
readmeQualityOk: true
url: "https://github.com/anbani/anbani"
homepage: "https://anbani.ge"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["georgian", "anbani", "georgia", "asomtavruli", "nuskhuri", "mkhedruli", "mtavruli", "georgian-alphabet", "georgian-language", "javascript"]
stars: 20
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 8
createdAt: "2018-03-07T06:48:39Z"
lastCommitAt: "2026-12-23T10:44:08Z"
lastReleaseAt: "2026-12-19T14:03:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 82
undervaluedScore: 64
maintainers: ["georgegach"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ded06ec94ee09b3870f2535e996fb6bc4afb9035802569d9bcfddd365e72847/anbani/anbani"
---

# Anbani · ანბანი

**Georgian alphabet and language toolkit for JavaScript, Python, Rust and Rattle.**

Convert between Georgian scripts, transliterate, analyse text and create TextArt. Explore the tools in your browser at [anbani.ge](https://anbani.ge).

Recorded with the Anbani 4.0.0 Rust CLI.

## Quickstart

### Terminal & Rust CLI

```sh
cargo install anbani-cli --locked
anbani tui "ანბანი"
```

Compare scripts and transliteration schemes side by side, inspect characters, explore Georgian numbers and switch between TextArt fonts. Use `1`–`8` to change tabs, `i` to edit the input, `:` for the command palette and `?` for help.

The CLI also works with shell pipelines and structured output:

```sh
anbani convert "ანბანი" -f mkhedruli -t asomtavruli
# ႠႬႡႠႬႨ

anbani --json inspect "ანბანი"
```

### JavaScript

```sh
npm install anbani
```

```js
import anbani from "anbani";

console.log(anbani.core.convert("ანბანი", "mkhedruli", "asomtavruli"));
// ႠႬႡႠႬႨ
```

### Python

```sh
python -m pip install anbani
```

```python
from anbani.core.converter import convert

print(convert("ანბანი", "mkhedruli", "asomtavruli"))
# ႠႬႡႠႬႨ
```

### Rust library

```sh
cargo add anbani-core
```
