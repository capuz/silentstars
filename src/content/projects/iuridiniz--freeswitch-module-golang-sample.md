---
repo: "iuridiniz/freeswitch_module_golang_sample"
name: "freeswitch_module_golang_sample"
description: "Sample module for FreeSWITCH using golang"
readmeQualityOk: true
url: "https://github.com/iuridiniz/freeswitch_module_golang_sample"
language: "Go"
languages: ["Go"]
languagePcts: [76]
topics: ["golang-examples", "golang", "freeswitch", "shared-module"]
stars: 9
forks: 7
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-10-21T11:43:26Z"
lastCommitAt: "2026-11-30T12:36:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 65
undervaluedScore: 44
maintainers: ["iuridiniz"]
openGraphImageUrl: "https://opengraph.githubassets.com/054237cc6403a209d61049825bbf0b66f05cc94220f8a4bce418a7657f131921/iuridiniz/freeswitch_module_golang_sample"
---

# freeswitch_module_golang_sample
Sample module for [FreeSWITCH](https://github.com/signalwire/freeswitch) using golang

## tl; dr

```bash
git clone https://github.com/iuridiniz/freeswitch_module_golang_sample.git mod_hello_world
cd mod_hello_world
make && make install

fs_cli -x 'load mod_hello_world'
fs_cli -x 'hello my friend'
```

## Requirements

Working gcc, golang, make and freeswitch with dev files.

## Compiling

Just call `make`

```bash
make
```

Makefile will use a freeswitch compiled and installed in `/usr/local/freeswitch`, you can change by passing `FREESWITCH_DIR=/path/to/your/freeswitch` to `make`:

```bash
make FREESWITCH_DIR="/opt/freeswitch"
``` 

Also, this program will try to use `go` tool from your PATH, but you can change this by passing `GO_BINARY=/path/to/your/go` to `make`:

```bash
make GO_BINARY="/path/to/go"
```

## Install

```bash
make install
```

## Test

On fs_cli, call:

```cli
freeswitch@localhost> load mod_hello_world
freeswitch@localhost> hello golang
```
