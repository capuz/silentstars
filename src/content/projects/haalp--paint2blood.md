---
repo: "haalp/paint2blood"
name: "paint2blood"
description: "Paint your code in Blood. Check every function. Benchmark it. Port Python, Go, TypeScript and Rust to Blood, checked against the original."
readmeQualityOk: true
url: "https://github.com/haalp/paint2blood"
homepage: "https://paint2blood.dev"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["agent-skills", "blood", "blood-lang", "differential-testing", "golang", "porting", "python", "rewrite", "rust", "typescript"]
stars: 19
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-24T14:11:28Z"
lastCommitAt: "2026-12-27T10:10:57Z"
lastReleaseAt: "2026-12-27T08:56:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 70
undervaluedScore: 41
maintainers: ["haalp"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbc117d9b557664229c0d6373272a58b15b430f56c69980356cbd53d8aadc377/haalp/paint2blood"
fundingLinks: ["GITHUB:https://github.com/haalp"]
---

**Port your Python, Go, TypeScript and Rust to [Blood](https://github.com/anomalyco/blood). It writes the functions, runs them against the originals, and keeps only what matches.**

Each block is a real function from an open source project. Red ones were ported with no hand edits and gave the same answers as the
original. **[See all of them, with both versions side by side](https://paint2blood.dev).**

| | Ported by itself | Of |
|---|---:|---:|
| Rust: TheAlgorithms, chrono, image and 10 more | 1,787 | 2,034 |
| Python: TheAlgorithms, keon/algorithms | 1,264 | 1,770 |
| Go: TheAlgorithms, gods, semver, go-humanize | 498 | 678 |
| TypeScript: es-toolkit, TheAlgorithms | 223 | 267 |

The second number is the functions it can take: ones that only work on their input. It lists the rest with the reason. What `draft` can't
translate stays a typed stub for you or your coding agent, and gets the same check. Then it times both versions. The tool itself is
written in Blood.
