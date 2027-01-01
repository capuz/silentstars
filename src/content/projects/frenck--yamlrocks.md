---
repo: "frenck/YAMLRocks"
name: "YAMLRocks"
description: "Rock-solid YAML for Python, written in Rust."
readmeQualityOk: true
url: "https://github.com/frenck/YAMLRocks"
homepage: "https://yaml.rocks"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [55, 45]
topics: ["python", "python-library", "python3", "rust", "rustlang", "yaml", "yaml-parser", "yaml-schema"]
stars: 123
forks: 2
openIssues: 1
closedIssues: 7
watchers: 2
contributors: 5
recentReleases: 2
createdAt: "2026-06-06T14:39:09Z"
lastCommitAt: "2027-01-01T10:42:27Z"
lastReleaseAt: "2026-10-17T18:22:29Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 97
undervaluedScore: 37
maintainers: ["frenck", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1261327662/d51d7650-61ba-4c7b-bf9e-02a68f042364"
fundingLinks: ["GITHUB:https://github.com/frenck", "PATREON:https://patreon.com/frenck", "CUSTOM:https://frenck.dev/donate/"]
discussionCount: 5
---

# 🪨 YAMLRocks

Rock-solid YAML for Python, written in Rust.

## About

YAMLRocks is the rock-solid YAML library for Python: a Rust-backed extension
that parses and emits YAML fast, follows the YAML 1.2 specification (with a
YAML 1.1 compatibility mode), and, unlike PyYAML, round-trips documents while
preserving comments, anchors, and formatting.

Rock-solid means three things: correct, secure by default, and fast, with a
Rust core doing the heavy lifting. (The R in Rock is for Rust.)

The Python YAML ecosystem has long forced a trade-off. YAMLRocks refuses it:

| Library       |      Fast       |   YAML 1.2   | Comments / round-trip | Native includes |
| ------------- | :-------------: | :----------: | :-------------------: | :-------------: |
| PyYAML        |  with C loader  | ✗ (1.1 only) |           ✗           |        ✗        |
| ruamel.yaml   | ✗ (pure Python) |      ✓       |           ✓           |        ✗        |
| **YAMLRocks** |    ✓ (Rust)     |      ✓       |           ✓           |        ✓        |
