---
repo: "pzfreo/quiddity"
name: "quiddity"
description: "Deterministic feature recognition for B-Rep geometry in STEP files written in Rust with Python bindings"
readmeQualityOk: true
url: "https://github.com/pzfreo/quiddity"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["3d", "aag", "cad", "feature-extraction", "python", "rust", "step"]
stars: 143
forks: 19
openIssues: 190
closedIssues: 226
watchers: 3
contributors: 6
recentReleases: 10
createdAt: "2026-10-06T21:53:42Z"
lastCommitAt: "2026-12-29T11:27:17Z"
lastReleaseAt: "2026-10-22T23:36:42Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 31
maintainers: ["pzfreo"]
openGraphImageUrl: "https://opengraph.githubassets.com/414dd2bd543df2215dbf7031a61783549e153ae896eb85617293c85f399b024e/pzfreo/quiddity"
---

# quiddity

quiddity reads a STEP model and finds its manufacturing features (holes, pockets, slots, bosses,
steps, fillets, chamfers, patterns, springs and turned profiles) with their measured sizes and
positions. It reads and writes AP242 PMI (dimensions, tolerances, datums, notes and their callouts),
and matches features between two revisions of a part. It works from the B-rep geometry alone, with no
CAD system, feature tree or OpenCascade: pure Rust, as a Python package, a command line or a Rust
library, and in the browser. For the same input it gives the same features, faces and structure on
macOS and Linux, with numbers that agree to 1e-6 (relative above magnitude 1) rather than to the
last bit; CI holds Linux x86_64 and macOS arm64 to a single corpus snapshot at that tolerance.
Windows wheels are built and the Python tests run on Windows, but recognition results are checked
only on Linux and macOS.
