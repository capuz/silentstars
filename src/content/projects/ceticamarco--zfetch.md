---
repo: "ceticamarco/zfetch"
name: "zfetch"
description: "Lightweight system information fetcher for Linux."
readmeQualityOk: true
url: "https://github.com/ceticamarco/zfetch"
language: "C"
languages: ["C"]
languagePcts: [99]
stars: 33
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-03-26T15:58:53Z"
lastCommitAt: "2026-12-29T14:37:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 26
maintainers: ["ceticamarco"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9981aa9228d4857c36486e27b4db6a2c543df39435c78496bb532cf73692271/ceticamarco/zfetch"
---

**zFetch** is a lightweight system information fetcher for Linux written in C99.
Unlike other system fetchers, this tool focuses on providing a simple, easy-to-remember
interface and configuration syntax, extremely fast startup and a reasonable amount
of core features.

## Installation
zFetch consists of a single source file which can be compiled with any modern C
compiler (Clang/GCC) on a Linux-based system. To build it, just issue the following command:

```sh
$ make
cc -Wall -Wextra -Werror -pedantic-errors -Wwrite-strings -std=c99 -O3 zfetch.c -o zfetch
```

This will produce a binary called `zfetch` that can be copied wherever you want.

## Usage
In its simplest form, you can just invoke the program without any additional parameter and it will
run with all options enabled, that is:

If you instead would like to granularly enable or disable some features,
you can do so by creating a configuration file in one of the following paths:

- `$HOME/.zfetch.conf`;  
- `$HOME/.config/zfetch/conf` (**this takes precedence**).

Inside it, you can specify which options to enable and which one to disable:
