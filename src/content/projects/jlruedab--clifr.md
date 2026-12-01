---
repo: "jlruedab/clifr"
name: "clifr"
description: "clifr is a Linux System Flight Recorder (SFR) that continuously captures processes, connections, open files and system counters, then shows accurate ps, ss, lsof, top (and 30+ other) tools' full-output for any past moment; tamper-proof and with very low-overhead."
readmeQualityOk: true
url: "https://github.com/jlruedab/clifr"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["audit", "cybersecurity-tools", "duckdb", "ebpf", "flight-recorder", "forensics", "incident-response", "linux", "monitoring", "observability"]
stars: 28
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-11-10T00:55:42Z"
lastCommitAt: "2026-12-01T11:57:35Z"
lastReleaseAt: "2026-11-29T06:40:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 42
maintainers: ["jlruedab"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fd36fdf2a63ad100b8da86b116424b2307ec784ee51f326df8e78eaa79942c0/jlruedab/clifr"
discussionCount: 3
---

# clifr — a Linux flight recorder (working prototype)

## What is clifr?

clifr (**command line flight recorder**) is a "black box" for Linux servers: a flight recorder that keeps a continuous record of what happens on the system, so you can go back later and see what the machine looked like at any moment in the past.

It comes in two parts:

- **`clifrd`**, the recorder. It runs as a background service and records non-stop:
  - which processes existed, with their CPU, memory and command line;
  - every process that started or exited, even if it lived for a few milliseconds;
  - every network connection: who opened it, to whom, and when;
  - open files, disks, mounts, network routes, logins, kernel messages and the system-wide counters.

  It keeps the data in `/var/lib/clifr`, 72 hours by default. It uses the kernel's eBPF so short-lived events don't slip through, and it is light: about 2% of one CPU core on a busy server in our tests.
- **`clifr`**, the query tool. It rebuilds the output of the usual commands (`ps`, `top`, `ss`, `lsof`, `df`, `free`, `vmstat`, `ip`, `dmesg` and 51 in total) **as they would have looked at a past moment**:
