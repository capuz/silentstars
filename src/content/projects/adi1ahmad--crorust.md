---
repo: "adi1ahmad/crorust"
name: "crorust"
description: "Build, cross-compile, sign and ship Rust apps to Android, iOS, macOS, Windows and Linux, from any of them."
readmeQualityOk: true
url: "https://github.com/adi1ahmad/crorust"
homepage: "https://crorust.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-10-22T14:24:46Z"
lastCommitAt: "2026-12-22T10:25:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 62
undervaluedScore: 31
maintainers: ["adi1ahmad", "crorust"]
openGraphImageUrl: "https://opengraph.githubassets.com/377d322bbc0f74e05068cdfa423cea7c027e6b6ceff372753d73c0115f0cc769/adi1ahmad/crorust"
---

---

`crorust` is a self-contained build, cross-compilation and packaging engine for Rust projects. It rests on two ideas:

- **Multi-host development.** Linux, macOS and Windows engineers use the same codebase and the same commands, with no host-specific wrapper scripts and no IDE lock-in.
- **Cross-target deployment.** Any host can compile, package and sign production artifacts (`.apk`, `.app`, `.msix`, `.AppImage`) for every supported platform.

**Website:** [crorust.com](https://crorust.com) · **Crates.io:** [crates.io/crates/crorust](https://crates.io/crates/crorust) · **Docs.rs:** [docs.rs/crorust/latest/crorust](https://docs.rs/crorust/latest/crorust/) · **Repository:** [github.com/adi1ahmad/crorust](https://github.com/adi1ahmad/crorust) · **Author:** Adil Ahmad &lt;adilahmad@tuta.io&gt;

---

## Why crorust

Shipping a Rust app to five platforms usually means five toolchains, and three of them only run on one OS. `crorust` replaces them with one CLI.
