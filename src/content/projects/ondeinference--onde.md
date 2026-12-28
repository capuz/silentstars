---
repo: "ondeinference/onde"
name: "onde"
description: "Open-source AI for Apple silicon devices."
readmeQualityOk: true
url: "https://github.com/ondeinference/onde"
homepage: "https://ondeinference.com/sdk"
language: "Rust"
languages: ["Rust"]
languagePcts: [58]
topics: ["inference-engine", "on-device-ai", "on-device-inference", "llm", "open-source-models", "image-generation", "open-weights"]
stars: 31
forks: 2
openIssues: 2
closedIssues: 12
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-03-04T15:28:38Z"
lastCommitAt: "2026-12-28T16:13:29Z"
lastReleaseAt: "2026-05-15T01:35:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 53
maintainers: ["setoelkahfi"]
openGraphImageUrl: "https://opengraph.githubassets.com/a354cf1b75098f7c8bfb1b928d2eea7140fbc0a5e555df1bd169312823ec0f13/ondeinference/onde"
discussionCount: 0
---

Onde runs LLMs and image models on the device: chat, streaming and tool calling over GGUF and
UQFF models, with Metal on Apple platforms and CPU everywhere else. No cloud, no per-call cost, no
user data leaving the device. Text works in the Swift, Kotlin, Flutter, React Native and web SDKs;
image generation (FLUX.1 Schnell, desktop-class memory) is Rust only for now.

[Ed](https://github.com/ondeinference/ed) is the agent layer on top. To try downloads, model
selection or GGUF export before writing app code, use [Onde CLI](https://github.com/ondeinference/onde-cli).

## Install

```sh
cargo add onde
```

A Rust app for iPhone, iPad or Apple TV also needs `fp16` turned on, or the build fails with
`instruction requires: fullfp16`. Add this to your project's `.cargo/config.toml`:

```toml
[target.aarch64-apple-ios]
rustflags = ["-C", "target-feature=+fp16"]

[target.aarch64-apple-ios-sim]
rustflags = ["-C", "target-feature=+fp16"]

[target.aarch64-apple-tvos]
rustflags = ["-C", "target-feature=+fp16"]

[target.aarch64-apple-tvos-sim]
rustflags = ["-C", "target-feature=+fp16"]

[target.x86_64-apple-tvos]
rustflags = ["-C", "target-feature=+fp16"]
```
