---
repo: "yegor256/hoc"
name: "hoc"
description: "Hits-of-Code Command Line Calculator, for Git and Subversion"
readmeQualityOk: true
url: "https://github.com/yegor256/hoc"
homepage: "https://www.yegor256.com/2014/11/14/hits-of-code.html"
language: "Ruby"
languages: ["Ruby", "Gherkin"]
languagePcts: [79, 21]
topics: ["ruby", "metrics", "hits-of-code", "command-line-tool", "git", "subversion"]
stars: 66
forks: 12
openIssues: 6
closedIssues: 22
watchers: 7
contributors: 9
recentReleases: 0
createdAt: "2014-11-11T06:48:08Z"
lastCommitAt: "2026-12-16T01:05:25Z"
lastReleaseAt: "2017-03-15T05:44:32Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 52
maintainers: ["yegor256", "renovate[bot]", "rultor"]
openGraphImageUrl: "https://opengraph.githubassets.com/aefff45a31dfa1c069db466e11a35611ccdb94fe701792fbf7d94b24604c20f4/yegor256/hoc"
---

# Hits of Code

It is a command line tool to calculate Hits-of-Code metric
in a source code repository (at the moment we support Git 2+ and Subversion 1.7+).
You can read more about Hits-of-Code metric in this blog post:
[Hits-of-Code Instead of SLoC](https://www.yegor256.com/2014/11/14/hits-of-code.html).

You can also use [hitsofcode.com](https://hitsofcode.com) by
[Valentin Brandl](https://www.vbrandl.net/), if you want to have a badge
in your repo.

Install it first:

```bash
gem install hoc
```

Run it locally and read its output:

```bash
hoc --help
```

For example, this is how you count hits of code
made by a specific author only (the value of `--author`
is matched as a regular expression against the author
name and email):

```bash
hoc --author="Fabricio Cabral"
```

You can also restrict the calculation by dates and
skip some files or directories from counting:

```bash
hoc --since=2024-01-01 --before=2024-12-31 --exclude="vendor/**"
```

For Subversion statistics you must have
[diffstat](https://sourceforge.net/projects/mingw/files/MSYS/Extension/diffstat/)
installed.
