---
repo: "bnorthern42/GridLock"
name: "GridLock"
description: "High-performance graphical debugger for MPI, OpenMP, and HPC workloads on Linux. Built natively with C++23 and Qt6 (Wayland/X11) over GDB/MI and LLDB-DAP, featuring synchronized multi-rank stepping, deadlock detection, array plotting, and Slurm/Spack integration."
readmeQualityOk: true
url: "https://github.com/bnorthern42/GridLock"
language: "C++"
languages: ["C++"]
languagePcts: [95]
topics: ["cpp23", "debugger", "disassembler", "fortran", "gdb", "hpc", "linux", "lldb", "memory-profiler", "mpi"]
stars: 10
forks: 2
openIssues: 3
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-20T22:35:18Z"
lastCommitAt: "2026-12-04T04:42:11Z"
lastReleaseAt: "2026-06-23T03:47:06Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 85
undervaluedScore: 41
maintainers: ["bnorthern42"]
openGraphImageUrl: "https://opengraph.githubassets.com/094eccd17094ab68c9689c9d5798fdbc441718cfa5628d1f4f4adaca10c4743e/bnorthern42/GridLock"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/bnorthern42"]
discussionCount: 12
---

# GridLock

*An open-source graphical debugger for parallel and high-performance computing.*

**GridLock** is a Linux graphical debugging workstation written in C++23 and Qt 6 for MPI, OpenMP, and native binary development. Powered by GDB (`GDB/MI3`) and LLDB (`DAP`), it coordinates up to 256 MPI ranks in one interface, attaches to running OpenMPI, MPICH, and Slurm jobs, and supports cross-architecture remote debugging via `gdbserver` and `qemu-user`.

Beyond standard stepping and breakpoints, GridLock detects MPI collective mismatches and circular wait-for deadlocks, diffs process memory across ranks with `process_vm_readv`, profiles heap allocations via `LD_PRELOAD`, and visualizes multi-rank scientific arrays, pointer graphs, and ELF64 control flow graphs.

[Download](#getting-started) · [Docs Site](https://bnorthern42.github.io/GridLock/) · [Documentation](#documentation) · [Quickstart](https://github.com/bnorthern42/GridLock/blob/HEAD/docs/Quickstart-and-Workflows.md) · [Roadmap](#roadmap)
