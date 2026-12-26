---
repo: "notnews/cnn_transcripts"
name: "cnn_transcripts"
description: "CNN Transcripts 2000--2025"
readmeQualityOk: true
url: "https://github.com/notnews/cnn_transcripts"
homepage: "https://gsood.com/research/cnn-transcripts-2000-2025/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["transcripts", "cnn", "cable-news", "computational-journalism", "news-corpus", "text-as-data"]
stars: 26
forks: 6
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 8
recentReleases: 0
createdAt: "2017-09-15T20:54:12Z"
lastCommitAt: "2026-12-26T20:47:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 83
undervaluedScore: 41
maintainers: ["soodoku", "actions-user", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bee68e277451ce3cf1e83e112268079822f04868910f4274fcbdb2ec4b457ab4/notnews/cnn_transcripts"
---

# CNN Transcripts, 2000–2025

The [V7 release on Zenodo](https://doi.org/10.5281/zenodo.25556385) contains **327,612 CNN transcript pages** dated January 1, 2000 through March 15, 2025. A page can cover a single segment, an hour or a longer broadcast. [CNN’s website](https://transcripts.cnn.com/) includes international programming and does not consistently identify the feed.

## Get the data

Sign in to [Zenodo](https://zenodo.org/records/25556385), select **Request access** and describe your research project. Access is restricted to research use.

| If you want to… | Start with |
|---|---|
| Analyze transcript text | `cnn-transcripts.parquet` and the field guide in `CNN-README.md`. Each row represents one website page with text. |
| Measure coverage | `cnn-shows.csv` for totals by program and `cnn-dates.csv` for individual dates, including those with no text. |
| Rebuild V7 | `cnn-reproduction.zip` for code, schedules, tests and saved CNN responses. Get the original inputs from [V6](https://doi.org/10.5281/zenodo.25476484) and follow `CNN-README.md`. |
