---
repo: "fjotur/fjotur"
name: "fjotur"
description: "Connect your devices. Run models none of them can run alone."
readmeQualityOk: true
url: "https://github.com/fjotur/fjotur"
homepage: "https://fjotur.com"
language: "Python"
languages: ["Python"]
languagePcts: [86]
stars: 13
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-12-12T21:15:49Z"
lastCommitAt: "2026-12-15T16:59:19Z"
lastReleaseAt: "2026-12-15T06:23:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 54
maintainers: ["imaknas"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1494367995/a6e86158-fd91-42be-8369-4c49c24b29d5"
---

[中文](https://github.com/fjotur/fjotur/blob/HEAD/README.zh-TW.md)

[Install](#install) · [Quick start](#quick-start) · [Models](#models) · [How it works](#how-it-works) ·
[Limitations](#status-and-known-limitations) · [Docs](#documentation) · [Contributing](https://github.com/fjotur/fjotur/blob/HEAD/CONTRIBUTING.md)

---

Fjotur joins the machines you already have, a Mac
and a Windows PC with an NVIDIA card for example, into one AI machine behind one OpenAI-compatible endpoint, so a model
too large for any one of them, or a big batch of work, is shared across all of them. Whichever device does the work, it
writes the same text for the same request, and if one is switched off mid-answer while another has room for its part,
the answer carries on with the same text, after a pause (seconds for a small model; about a minute for the 35B mixture-of-experts
model, whose missing layers have to load, measured with an earlier 4-bit file of it).
