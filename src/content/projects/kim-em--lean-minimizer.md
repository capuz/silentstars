---
repo: "kim-em/lean-minimizer"
name: "lean-minimizer"
description: "Lean test case minimizer using delta debugging"
readmeQualityOk: true
url: "https://github.com/kim-em/lean-minimizer"
language: "Lean"
languages: ["Lean"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 9
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-12-18T21:55:18Z"
lastCommitAt: "2026-12-16T02:11:54Z"
status: "thriving"
tags: []
healthScore: 87
undervaluedScore: 32
maintainers: ["kim-em"]
openGraphImageUrl: "https://opengraph.githubassets.com/321e434584057bb47ec7bea0528db9bc1bd9ce986bb00f4c2f6aaa529a0d2b5a/kim-em/lean-minimizer"
---

# lean-minimizer

A Lean test case minimizer that uses delta debugging with dependency analysis to produce minimal, self-contained test cases.

## Usage

```bash
lake exe minimize <file.lean> [options]
```

### Options

- `--marker <PATTERN>`: Pattern to search for in commands to identify the invariant section (default: `#guard_msgs`)
- `-o, --output <FILE>`: Write output to FILE (default: `<input>.out.lean`)
- `-q, --quiet`: Suppress progress information during minimization
- `--resume`: Resume from the output file if it exists (useful for continuing interrupted runs)
- `--full-restarts`: Disable parsimonious restarts (for debugging)
- `--no-<PASS>`: Disable a specific pass:
  - `--no-module-removal`: Module system removal
  - `--no-delete`: Command deletion (also disables empty scope and singleton namespace passes)
  - `--no-sorry`: Body replacement (sorry)
  - `--no-text-subst`: Text substitution
  - `--no-extends`: Extends simplification
  - `--no-import-minimization`: Import minimization
  - `--no-import-inlining`: Import inlining
- `--only-<PASS>`: Run only a specific pass:
  - `--only-module-removal`: Module system removal
  - `--only-delete`: Command deletion
  -…
