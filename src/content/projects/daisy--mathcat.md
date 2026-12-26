---
repo: "daisy/MathCAT"
name: "MathCAT"
description: "Making mathematics accessible through multilingual speech, braille, and interactive navigation"
readmeQualityOk: true
url: "https://github.com/daisy/MathCAT"
homepage: "https://daisy.github.io/MathCAT/"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["mathematics", "assistive-technology", "accessibility", "braille", "mathml", "rust", "screenreader"]
stars: 142
forks: 114
openIssues: 135
closedIssues: 410
watchers: 9
contributors: 72
recentReleases: 6
createdAt: "2021-07-24T04:45:24Z"
lastCommitAt: "2026-12-26T20:24:16Z"
lastReleaseAt: "2026-12-26T20:36:32Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "release_machine", "fork_magnet"]
healthScore: 94
undervaluedScore: 55
maintainers: ["NSoiffer", "moritz-gross", "pablgonz"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbe990014b0105102b1db1f374cef76dcb83464f89b3a0f310117dfc7d432390/daisy/MathCAT"
discussionCount: 17
---

# MathCAT

**Read math aloud, follow it in braille, and explore it one part at a time.**

MathCAT (Math Capable Assistive Technology) is an open-source Rust library that turns **MathML** into text for speech synthesizers and Unicode braille. It lets readers navigate the structure of an expression, from a whole fraction down to a single digit.<br clear="left">

**[Try the browser demo](https://daisy.github.io/MathCATDemo/)** · [Screen reader guide](https://daisy.github.io/MathCAT/users.html) · [Integrate MathCAT](#integrate-mathcat) · [Contribute](#contribute) · [Documentation](https://daisy.github.io/MathCAT/) · [Mailing list](https://www.surveymonkey.com/r/HXTLXGN)

## What readers can explore

Using the simple example **1 / (x + 1)**, the reader can hear the whole fraction, revisit just the denominator, or follow the matching cells on a braille display.

| Output | Example |
| --- | --- |
| English ClearSpeak | the fraction with numerator 1; and denominator x plus 1 |
| Nemeth braille | ⠹⠂⠌⠭⠬⠂⠼ |
| Numerator alone | in numerator; 1 |
| Denominator alone | in denominator; x plus 1 |
