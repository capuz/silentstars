---
repo: "lnpdev/procsnap"
name: "procsnap"
description: "Procsnap is a lightweight Linux process profiler written in C."
readmeQualityOk: true
url: "https://github.com/lnpdev/procsnap"
language: "C"
languages: ["C"]
languagePcts: [97]
topics: ["c", "cli", "linux", "proc", "process-monitor", "suckless"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-06-28T21:47:05Z"
lastCommitAt: "2026-12-28T13:54:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 23
maintainers: ["lnpdev", "IIIlllIIIllI"]
openGraphImageUrl: "https://opengraph.githubassets.com/db5260f2c7e3b48fdf4e6be850cf8fefb2fb98b32668ad7690adce83eb063f48/lnpdev/procsnap"
discussionCount: 1
---

# Procsnap

Procsnap is a project that follows the suckless philosophy.

## What is procsnap exactly?

Procsnap is a lightweight Linux process profiler.

# Installation

## Clone the repo

```bash
git clone https://github.com/lnpdev/procsnap
cd procsnap/
```

## Install

Execute the command below in the procsnap directory.

```bash
make install
```

If needed use sudo/doas.

# Uninstall

```bash
make uninstall
```

## Launch
Once the previous step is complete, you can launch the tool.
```bash
./procsnap <pid>          (see basic infos for a given PID)
./procsnap --json <pid>   (same as previous command but with JSON output)
./procsnap --diff <pid>   (see diff in VmRSS, VmSize or State of a given PID with a 1 sec interval)
./procsnap -g <name>      (in dev)
```

# Contributions/Feedback

I will be happy if you want to open issues, give feedback, or even contribute.

## Contributions

If you want to contribute to this project, you can follow the instructions here: [CONTRIBUTING.md](https://github.com/lnpdev/procsnap/blob/HEAD/CONTRIBUTING.md).

# Thanks

Hope you will enjoy this project.
