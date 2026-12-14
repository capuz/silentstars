---
repo: "dadevel/shells"
name: "shells"
description: "Collection of Reverse, Bind & Web Shells"
readmeQualityOk: true
url: "https://github.com/dadevel/shells"
language: "PHP"
languages: ["PHP"]
languagePcts: [31]
topics: ["bind-shell", "reverse-shell", "web-shell", "offsec", "pentesting"]
stars: 16
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2022-03-30T21:30:11Z"
lastCommitAt: "2026-12-14T10:02:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 30
maintainers: ["dadevel"]
openGraphImageUrl: "https://opengraph.githubassets.com/45f8a613211a98efc428dd291056631fe2d1829abd9b93bb3ee14a34d7d82560/dadevel/shells"
---

# Shells

A collection of reverse, bind and web shells from all over the internet.

## Setup

With [uv](https://github.com/astral-sh/uv).

~~~ bash
uv tool install git+https://github.com/dadevel/shells.git@main
~~~

## Usage

Just run `getshell` and select one of the many templates.

Some advanced templates require manual steps:

- [TCP reverse shell in C++ as Windows DLL](https://github.com/dadevel/shells/blob/HEAD/getshell/templates/reverse/connector/windows-cpp/)
- [Cross-platform TCP reverse shell with Cosmopolitan Libc](https://github.com/dadevel/shells/blob/HEAD/getshell/templates/reverse/connector/cosmopolitan/)
- [TCP reverse shell in Go](https://github.com/dadevel/shells/blob/HEAD/getshell/templates/reverse/connector/golang/)
- [Reverse shell listener with Tmux and Socat](https://github.com/dadevel/shells/blob/HEAD/getshell/templates/reverse/listener/tmux-socat-multiplexer/)
- [Python ELF loader via `memfd_create()` on Linux](https://github.com/dadevel/shells/blob/HEAD/getshell/templates/exec/memfd-create.py)
- [Python shellcode loader on Linux](https://github.com/dadevel/shells/blob/HEAD/getshell/templates/exec/mmap-ctype.py)
-…
