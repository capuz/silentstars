---
repo: "jlruedab/clifr"
name: "clifr"
description: "clifr is a Linux System Flight Recorder (SFR) that continuously captures processes, connections, open files and system counters, then shows accurate ps, ss, lsof, top (and 50+ other) tools' full-output for any point in the past; tamper-evident and with very low-overhead."
readmeQualityOk: true
url: "https://github.com/jlruedab/clifr"
homepage: "https://jlruedab.github.io/clifr/"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["audit", "cybersecurity-tools", "duckdb", "ebpf", "flight-recorder", "forensics", "incident-response", "linux", "monitoring", "observability"]
stars: 66
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2026-11-10T00:55:42Z"
lastCommitAt: "2026-12-28T07:34:39Z"
lastReleaseAt: "2026-12-28T07:59:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 38
maintainers: ["jlruedab"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc78a25e3b27d1ba63a906680c9132a2261571bf2f8470f096310e8201397be9/jlruedab/clifr"
discussionCount: 7
---

# clifr — a Linux flight recorder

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

  ```sh
  clifr --at "2026-11-12 02:45" "ps aux"
  ```
