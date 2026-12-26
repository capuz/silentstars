---
repo: "libra-tools/git-internal"
name: "git-internal"
description: "Internal Git infrastructure, experiments, and foundational components for Git-compatible monorepo systems"
readmeQualityOk: true
url: "https://github.com/libra-tools/git-internal"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["rust", "git", "vcs"]
stars: 15
forks: 112
openIssues: 0
closedIssues: 18
watchers: 2
contributors: 20
recentReleases: 0
createdAt: "2025-09-21T12:19:40Z"
lastCommitAt: "2026-10-27T15:46:18Z"
lastReleaseAt: "2026-07-29T06:27:41Z"
status: "at_risk"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 71
undervaluedScore: 50
maintainers: ["genedna", "dependabot[bot]", "pollychen-lab"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd9fd89928385350c3bdf4b49d066eee8b0803c21c0be50f4bcb86842e36a6de/libra-tools/git-internal"
postedAt: "2026-07-29T06:18:55.015Z"
---

## Git Internal Module

Git-Internal is a high-performance Rust library for Git internal objects, Pack files, and AI-assisted development workflows. It provides comprehensive support for Git's internal object storage format with delta compression, memory management, concurrent processing, and a structured AI object model that captures the full lifecycle of AI-driven code changes — from user intent through planning, execution, validation, and final decision.

## Overview

This library handles Git internal objects and Pack files efficiently, supporting both reading and writing with optimized memory usage and multi-threaded processing. Beyond the standard Git object model (Blob, Tree, Commit, Tag), it introduces a suite of **AI objects** (Intent, Plan, Task, Run, PatchSet, Evidence, Decision, and more) that record and audit every step of an AI agent's interaction with a codebase. These AI objects are stored as content-addressed JSON blobs in the Git object database, enabling reproducibility, auditability, and provenance tracking for AI-generated code changes.

## Quickstart

Decode a pack (offline):
