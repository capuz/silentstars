---
repo: "drdv/makefile-doc"
name: "makefile-doc"
description: "AWK script for Makefile docs"
readmeQualityOk: true
url: "https://github.com/drdv/makefile-doc"
language: "Awk"
languages: ["Awk", "Python"]
languagePcts: [62, 26]
stars: 6
forks: 0
openIssues: 0
closedIssues: 94
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-12-19T23:22:57Z"
lastCommitAt: "2026-12-05T19:39:26Z"
lastReleaseAt: "2025-11-04T08:20:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 77
maintainers: ["drdv"]
openGraphImageUrl: "https://opengraph.githubassets.com/6433328093cbdb57e479db2e18344fc4118974535530e686de91bde10a202ad6/drdv/makefile-doc"
---

# makefile-doc

Generate `make help` from comments in your Makefile.

`makefile-doc.awk` is a single awk script with no dependencies other than `awk`. It reads your
Makefiles and prints the targets and variables you documented, with sections, colors, and optional
export to HTML and LaTeX.

```Makefile
help: ## Show this help
	@awk -f makefile-doc.awk $(MAKEFILE_LIST)

## Number of parallel jobs
JOBS := 4

##@
##@ --- Build ---
##@

## Compile the project
build:

## Run the tests
## (set `JOBS` to run them in parallel)
test: build

##@
##@ --- Release ---
##@

##! Publish the release (cannot be undone)
publish: test

##% Use `publish` instead
upload:
```

Running `make` prints:

width="600">

See [this blog post](https://drdv.github.io/blog/202511-makefile-doc) for another example.

The script started as a more elaborate version of [this
one-liner](https://gist.github.com/prwhite/8168133).

**Contents:** [Install](#install) ·
[Writing docs](#writing-docs) ·
[Options](#options) ·
[Substitutions](#substitutions) ·
[Export to HTML and LaTeX](#export-to-html-and-latex) ·
[Limitations](#limitations) ·
[Development](#development)
