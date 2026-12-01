---
repo: "TigreGotico/text2spoken"
name: "text2spoken"
description: "Rewrite written text into the words a voice speaks: numbers, dates, times, units, titles and contractions"
readmeQualityOk: true
url: "https://github.com/TigreGotico/text2spoken"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 8
forks: 3
openIssues: 249
closedIssues: 117
watchers: 2
contributors: 4
recentReleases: 10
createdAt: "2026-11-06T14:16:59Z"
lastCommitAt: "2026-12-01T21:49:24Z"
lastReleaseAt: "2026-11-09T20:30:51Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 53
maintainers: ["github-actions[bot]", "openvoiceos-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc02d10439bc3a4369b081ac26336ca10cd6436f0fb77f539e8d44b2c28b52da/TigreGotico/text2spoken"
---

# text2spoken

text2spoken rewrites written text into the words that a person says when they read it aloud. It reads numbers, dates, times, money, measures, percentages, telephone numbers, colours, abbreviations, and e-mail and web addresses. The rest of the text stays as it is, character for character. It uses no network and no model.

Try it in the browser: [text2spoken on Hugging Face](https://huggingface.co/spaces/TigreGotico/text2spoken), with examples for each language.

## Quickstart

```bash
uv pip install --prerelease=allow text2spoken
```

```python
>>> from text2spoken import normalize
>>> normalize("Dr Smith paid £3.50 for 2 tickets on 14 March 2024.", "en-GB")
'Doctor Smith paid three pounds and fifty pence for two tickets on the fourteenth of March twenty twenty-four.'
>>> normalize("Meet on 03/04/2025 at 7:30 pm.", "en-US")
'Meet on March fourth twenty twenty-five at seven thirty PM.'
>>> normalize("O Dr. Silva pagou 2,50 € às 14:30.", "pt-PT")
'O Doutor Silva pagou dois euros e cinquenta cêntimos às catorze e trinta.'
```
