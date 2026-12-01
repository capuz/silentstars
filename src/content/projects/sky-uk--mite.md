---
repo: "sky-uk/mite"
name: "mite"
description: "Mite - A Python Performance Testing Framework"
readmeQualityOk: true
url: "https://github.com/sky-uk/mite"
homepage: "https://sky-uk.github.io/mite/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 30
forks: 11
openIssues: 18
closedIssues: 14
watchers: 28
contributors: 25
recentReleases: 0
createdAt: "2018-11-29T10:35:06Z"
lastCommitAt: "2026-12-01T09:02:28Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 83
undervaluedScore: 43
maintainers: ["DavAnnunz", "jb098", "Gopikarthicksky"]
openGraphImageUrl: "https://opengraph.githubassets.com/f2828574854e25ca854617e862f9b5f9976d60454b4d86cc94bf8caf9681c6ad/sky-uk/mite"
---

# Mite

-----

## Load Testing Framework

Mite is a load testing framework with distributed components written in Python.
Requests are executed asynchronously, allowing large throughput from relatively small infrastructure.

## Installation

```bash
pip install mite
```

This requires that you have libcurl installed on your system (including C header files for development, which are often distributed separately from the shared libraries).  On Ubuntu, this can be accomplished with the command:

```
sudo apt install libcurl4 libcurl4-openssl-dev
```
(NB we use a version of libcurl linked against openssl rather than
gnutls. This was originally because gnutls had high memory usage; that
issue has since been resolved, so use whichever you prefer)

You can also use the dockerfile included in this repository to run
mite.  In order to get a shell in a container with mite installed, run
these commands (assuming you have docker installed on your machine):
```
docker build -t mite .
docker run --rm -it mite sh
```

Run `mite --help` for a full list of commands
