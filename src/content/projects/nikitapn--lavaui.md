---
repo: "nikitapn/LavaUI"
name: "LavaUI"
description: "A declarative UI framework in Swift and a Linux desktop environment"
readmeQualityOk: true
url: "https://github.com/nikitapn/LavaUI"
homepage: "https://lavaui.nikitapn.com"
language: "Swift"
languages: ["Swift", "C++"]
languagePcts: [71, 24]
topics: ["gui", "swift", "swift-linux", "vulkan-renderer", "yoga-layout", "agentic-engineering", "wayland", "wayland-compositor", "code-editor", "file-explorer"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-07-26T18:14:44Z"
lastCommitAt: "2026-12-01T23:50:52Z"
lastReleaseAt: "2026-11-29T00:09:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 65
maintainers: ["nikitapn"]
openGraphImageUrl: "https://opengraph.githubassets.com/1babb6bdb0ebcf37beb3bada00d6845aeb8c1668a6b36d50b315c617523bead5/nikitapn/LavaUI"
---

# LavaUI

A declarative UI framework for Swift on Linux, with its own GPU renderer — and
a Wayland desktop built on top of it.

```swift
struct Counter: View {
    @State private var count = 0

    var body: some View {
        VStack(padding: 8) {
            Text("count: \(count)", color: .accent)
            Text("[ increment ]", onClick: { count += 1 })
        }
    }
}
```

If you have written SwiftUI, this will look familiar: views are small structs
with a `body`, state lives in `@State`, and the framework redraws what changed.
Everything underneath — layout, text, rendering — is part of this repository.

The repo has two halves:

- **The framework** (`LavaUI`) — for writing desktop apps in Swift.
- **The Lava desktop** — a Wayland compositor with a panel, dock, launcher and
  a set of apps, all written with LavaUI. Ordinary Linux apps run on it too.

Linux only for now.

## Quick start

On Debian or Arch:

```bash
git clone https://github.com/nikitapn/LavaUI.git && cd LavaUI
./scripts/bootstrap.sh --yes      # installs everything, builds everything
swift run HelloWorld              # the demo
```
