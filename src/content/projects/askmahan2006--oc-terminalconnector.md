---
repo: "Askmahan2006/OC-TerminalConnector"
name: "OC-TerminalConnector"
description: "A simple Linux command-line wrapper for openconnect VPN"
readmeQualityOk: true
url: "https://github.com/Askmahan2006/OC-TerminalConnector"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["bash-script", "bashrc-configs", "linux", "linux-shell", "vpn", "vpn-connections", "opencnnect"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-10-02T10:24:03Z"
lastCommitAt: "2026-12-22T12:57:09Z"
lastReleaseAt: "2026-10-07T08:51:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 22
maintainers: ["Askmahan2006", "Eljees"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b27279ea9c5bc8599141ddbbf3222aa1c6a972de282d12f1d706d30addec9e8/Askmahan2006/OC-TerminalConnector"
---

# OC-TerminalConnector

A tiny command-line wrapper around [`openconnect`](https://www.infradead.org/openconnect/) that lets you connect to a VPN with a single word: `vpn`.

```console
$ vpn                         # connect (runs in the background)
VPN connected to vpn.example.com.

$ vpn status
VPN is running.

$ vpn change-server other.example.com
Server changed to other.example.com.

$ vpn off
VPN disconnected.
```

## Features

- **One command** to connect, disconnect, check status and switch servers
- **Runs in the background**, so your terminal stays free
- **Credentials stay out of the script**: they live in a private config file (`chmod 600`, enforced)
- **Works from any shell** (bash, zsh, fish, dash, ...) because the script carries its own `#!/usr/bin/env bash` shebang
- **Safe prompt handling**: passwords never appear in the process list or in temporary files, and special characters in passwords are supported
- **No retry loops**: if the login is rejected, it stops instead of hammering the server

## Requirements

Make sure these are installed **before** you install the project:
