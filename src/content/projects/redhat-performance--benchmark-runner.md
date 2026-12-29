---
repo: "redhat-performance/benchmark-runner"
name: "benchmark-runner"
description: "Containerized Python based Framework for running and visualizing benchmark workloads on any Kubernetes/ OpenShift and runtime kinds pods, kubevirt virtual machines simply and safely"
readmeQualityOk: true
url: "https://github.com/redhat-performance/benchmark-runner"
language: "Python"
languages: ["Python"]
languagePcts: [66]
stars: 39
forks: 28
openIssues: 25
closedIssues: 14
watchers: 7
contributors: 34
recentReleases: 0
createdAt: "2021-07-14T06:26:20Z"
lastCommitAt: "2026-12-29T08:03:36Z"
lastReleaseAt: "2026-07-23T09:47:19Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 86
undervaluedScore: 55
maintainers: ["github-actions[bot]", "ebattat", "minlei98"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/385836731/84831581-69ea-480c-b82d-56a0c053a012"
discussionCount: 4
---

-----------------

# Benchmark-Runner: Running benchmarks

## What is it?

**benchmark-runner** is a containerized Python lightweight and flexible framework for running benchmark workloads
on Kubernetes/OpenShift runtype kinds Pod and VM.

This framework support the following embedded workloads:

* [hammerdb](https://hammerdb.com/): running hammerdb workload on the following databases: MSSQL, Mariadb, Postgresql in Pod or VM with [Configuration](https://github.com/redhat-performance/benchmark-runner/blob/HEAD/benchmark_runner/common/template_operations/templates/hammerdb)
* [stressng](https://wiki.ubuntu.com/Kernel/Reference/stress-ng): running stressng workload in Pod or VM [Configuration](https://github.com/redhat-performance/benchmark-runner/blob/HEAD/benchmark_runner/common/template_operations/templates/stressng)
* [sysbench](https://github.com/akopytov/sysbench): running sysbench workload in Pod or VM with [Configuration](https://github.com/redhat-performance/benchmark-runner/blob/HEAD/benchmark_runner/common/template_operations/templates/sysbench)
* [uperf](http://uperf.org/): running uperf workload in Pod or VM with…
