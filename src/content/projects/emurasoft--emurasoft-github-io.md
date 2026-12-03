---
repo: "Emurasoft/emurasoft.github.io"
name: "emurasoft.github.io"
description: "Sphinx project for https://help.emeditor.com/"
readmeQualityOk: true
url: "https://github.com/Emurasoft/emurasoft.github.io"
homepage: "http://help.emeditor.com/"
language: "HTML"
languages: ["HTML"]
languagePcts: [88]
stars: 30
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2023-06-28T22:29:06Z"
lastCommitAt: "2026-12-03T02:59:54Z"
lastReleaseAt: "2023-11-09T01:31:44Z"
status: "thriving"
tags: []
healthScore: 88
undervaluedScore: 58
maintainers: ["MakotoE"]
openGraphImageUrl: "https://opengraph.githubassets.com/520f62b9f7775d1f9af96a4782b0dc34de125336a035c9a5eca5a444152e91b0/Emurasoft/emurasoft.github.io"
---

# EmEditor Help

Sphinx project for [https://help.emeditor.com/](https://help.emeditor.com/).

The Help content has moved into the Astro project: Markdown lives under `src/content/help/<lang>/` and images under `public/<lang>/_images/`. The Sphinx build instructions below no longer run. `bun run baseline` captured the Sphinx baseline and must run before the content move; after the move, `bun run baseline:verify` validates the frozen fixture.

# Build instructions

1. Install Python, then clone this repo.
2. `cd` to your local folder of the repo.
3. Optionally, create and activate a new virtual environment (venv).
4. Run `pip install -r requirements.txt` to get all dependencies.
5. Set the `PROJECT` variable to the language to build, then build the pages with `sphinx-build`. In PowerShell, the command is:

```
$env:PROJECT='en'
sphinx-build . _build/en
```
