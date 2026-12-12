---
repo: "justapig9020/rUOoOeP"
name: "rUOoOeP"
description: "A out-of-order execution processor emulator which written in rust"
readmeQualityOk: true
url: "https://github.com/justapig9020/rUOoOeP"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-01-04T15:43:02Z"
lastCommitAt: "2026-12-12T18:42:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 34
maintainers: ["justapig9020"]
openGraphImageUrl: "https://opengraph.githubassets.com/82e90c63efd017e045b0c7be848099ec460f7c1765ab20ce3b514c20a5353348/justapig9020/rUOoOeP"
---

# ruOoOep

## Introduction

**ruOoOep** is an out-of-order processor emulator written in Rust. It can directly execute assembly code and shows the cycle by cycle result on the TUI. Also, **ruOoOep** provides an interface to easily add new assembly instructions. As a proof of concept, ruOoOep currently supports basic arithmetic and memory access instructions.

## Features

- Implements out-of-order execution based on Tomasulo's algorithm.
- Displays each cycle's execution results through a TUI, including register renaming in the register file, instructions in the reservation station, and instructions currently being executed.
- Provides an interface for easily adding new instructions.
- Runs an interactive visual demo in the browser using the same Rust core via WebAssembly.

## Installation and Usage

### Requirements

- git
- cargo

### Example

1. Clone the repository:
   ```bash
   git clone https://github.com/justapig9020/rUOoOeP
   ```
2. Run the emulator:
   ```bash
   cargo run
   ```
