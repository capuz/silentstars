---
repo: "topimiettinen/ld-so-daemon"
name: "ld-so-daemon"
description: "Dynamic loading with privilege separation"
readmeQualityOk: true
url: "https://github.com/topimiettinen/ld-so-daemon"
language: "C"
languages: ["C"]
languagePcts: [93]
topics: ["c", "dynamic-loading", "security", "privilege-separation", "seccomp", "hardening", "elf-loader", "aslr", "linux"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2021-10-31T21:53:42Z"
lastCommitAt: "2027-01-01T11:40:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 55
maintainers: ["topimiettinen", "mistral-vibe"]
openGraphImageUrl: "https://opengraph.githubassets.com/9261d8240bd0731373e0363d118bc3eb0c33e1aa439aa10de21b4940f30a4327/topimiettinen/ld-so-daemon"
---

# ld-so-daemon

`ld-so-daemon` replaces dynamic loader `ld.so` with a very simple client and more complex server.
The server does all ELF relocation processing based on predefined configuration profiles.
The purpose of all this is to allow a scenario, where the client doesn't have access to any programs or libraries at all.
Also the server doesn't need access to anything else than the served programs and libraries but not for example client's configuration files or user data.
Configuration for the server can be generated when the programs or libraries are installed or updated.
This should be useful for hardening systemd services or it could be integrated into [Firejail](https://github.com/netblue30/firejail).

The server listens to a UNIX socket.
It is used to pass file descriptors to the client and send the client commands to:
- `mmap()` or `munmap()` memory areas
- switch stack pointer to a new memory area
- call a function at an address
- `exit()`
- `close()` received file descriptors
- install system call filters with `seccomp()`

Using these primitives, dynamic loading can be achieved.
