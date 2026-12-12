---
repo: "davidly/rvos"
name: "rvos"
description: "Loads and runs Linux RISC-V .elf files on Linux, MacOS, and Windows."
readmeQualityOk: true
url: "https://github.com/davidly/rvos"
language: "C"
languages: ["C", "C++"]
languagePcts: [52, 33]
topics: ["risc-v", "riscv", "riscv-emulator", "riscv64", "emulator", "linux", "macos", "windows"]
stars: 16
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-02-26T23:41:46Z"
lastCommitAt: "2026-12-12T18:52:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 56
maintainers: ["davidly"]
openGraphImageUrl: "https://opengraph.githubassets.com/95ac5986f9a133db59caa8b0710442999dd9e1343e062c6e05ef61ba4958a2b1/davidly/rvos"
discussionCount: 0
---

# rvos
Loads and runs Linux RISC-V .elf files on Linux, MacOS, and Windows.

    usage: rvos <elf_executable>

    arguments:    -e     just show information about the elf executable; don't actually run it
                  -g     (internal) generate rcvtable.txt
                  -h:X   # of meg for the heap (brk space) 0..1024 are valid. default is 10
                  -i     if -t is set, also enables risc-v instruction tracing
                  -m:X   # of meg for mmap space 0..1024 are valid. default is 10
                  -p     shows performance information at app exit
                  -t     enable debug tracing to rvos.log
