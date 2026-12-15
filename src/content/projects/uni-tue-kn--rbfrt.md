---
repo: "uni-tue-kn/rbfrt"
name: "rbfrt"
description: "Rust BFRT interface to configure Intel Tofino switches."
readmeQualityOk: true
url: "https://github.com/uni-tue-kn/rbfrt"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 4
recentReleases: 2
createdAt: "2023-11-24T14:39:58Z"
lastCommitAt: "2026-12-15T10:03:18Z"
lastReleaseAt: "2026-12-15T10:06:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 56
maintainers: ["n1tr0-5urf3r", "p4tg-release[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b86b68169a5a0ca521668c6c1a55aede045b2e9827f3d5e3052dc6208e75507/uni-tue-kn/rbfrt"
---

# Rust BF Runtime Interface (RBFRT)

 

- [Rust BF Runtime Interface (RBFRT)](#rust-bf-runtime-interface-rbfrt)
  - [Overview](#overview)
  - [Features](#features)

## Overview

This repository contains the source code of *Rust Barefoot Runtime (RBFRT): Fast Runtime Control for the Intel Tofino* ([preprint paper](https://arxiv.org/abs/2501.17271)).

The RBFRT is a Rust-based control plane library.
It provides a fast and memory-safe interface to configure the Intel Tofino.
It uses gRPC and the official Protobuf definitions of the [Open-Tofino](https://github.com/barefootnetworks/Open-Tofino) GitHub repository.

## Features

- **BFRuntime gRPC Interface** - High-level table, register, and digest operations
- **Thrift PD API Support** (optional) - Low-level platform-dependent operations
  - Port MTU configuration
  - Traffic Manager (TM) APIs
  - Multicast and pipeline management

  To enable the optional Thrift PD API support in your project, activate the `thrift-support` feature:
