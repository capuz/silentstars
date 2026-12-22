---
repo: "labri-progress/cidiff"
name: "cidiff"
description: "Awesome differ for CI build logs"
readmeQualityOk: true
url: "https://github.com/labri-progress/cidiff"
language: "Java"
languages: ["Java"]
languagePcts: [91]
stars: 6
forks: 1
openIssues: 0
closedIssues: 3
watchers: 10
contributors: 8
recentReleases: 0
createdAt: "2021-11-25T19:56:21Z"
lastCommitAt: "2026-12-22T12:48:43Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_watch"]
healthScore: 85
undervaluedScore: 41
maintainers: ["jrfaller"]
openGraphImageUrl: "https://opengraph.githubassets.com/26d112709c2a3f447a2602282ad7c415a3e0df5fe9e5695a847d40585e297a74/labri-progress/cidiff"
discussionCount: 0
---

# CiDiff

Awesome differ for CI build logs

## Installation

### From source

Install JDK 21, then clone and compile the repository.

```bash
git clone https://github.com/labri-progress/cidiff.git
cd cidiff
./gradlew build
```

The installed launcher is `build/install/cidiff-shadow/bin/cidiff`.

## Usage

The command line is defined as such:

```bash
cidiff LEFT_LOG_FILE RIGHT_LOG_FILE -o KEY VALUE -o KEY VALUE
```

With `LEFT_LOG_FILE` the path the original log file and `RIGHT_LOG_FILE` the path to the modified log file.

Options can be provided after these two mandatory arguments using the following syntax: `-o KEY VALUE`.

Available options are described when you run the program without any arguments

# Citation

If you CiDiff in an academic work, we would love if you cite the following article:
