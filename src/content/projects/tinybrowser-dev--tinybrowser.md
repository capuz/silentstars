---
repo: "tinybrowser-dev/tinybrowser"
name: "tinybrowser"
description: "A small headless browser for AI agents in a single binary."
readmeQualityOk: true
url: "https://github.com/tinybrowser-dev/tinybrowser"
homepage: "https://tinybrowser.ericc.ch"
language: "Rust"
languages: ["Rust"]
languagePcts: [70]
topics: ["rust", "browser"]
stars: 16
forks: 0
openIssues: 95
closedIssues: 136
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-08-21T18:16:17Z"
lastCommitAt: "2026-12-04T20:27:16Z"
lastReleaseAt: "2026-12-03T08:47:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 92
undervaluedScore: 51
maintainers: ["ericc-ch"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1342103196/8cb9efcd-199b-4fa0-bed6-aebb43bda113"
fundingLinks: ["GITHUB:https://github.com/ericc-ch", "KO_FI:https://ko-fi.com/ericc_ch"]
---

# tinybrowser

A headless browser for AI agents in one small Rust binary.

It speaks the Chrome DevTools Protocol and W3C WebDriver (Classic and BiDi), so
Playwright and Selenium can drive it. It also compiles to WebAssembly, which is
how the [live demo](https://tinybrowser.ericc.ch/) runs inside your browser.

tinybrowser is experimental:

- Not every Web API is implemented yet. The [WPT page](https://tinybrowser.ericc.ch/wpt)
  shows current coverage.
- JavaScript runs on QuickJS-ng with no JIT, so JS-heavy pages are slower than
  on V8.
- There is no out-of-process iframe isolation yet, and OS sandboxing is not
  battle-tested.
- Rendering is headless, one-shot screenshots only.

Full documentation: <https://tinybrowser.ericc.ch/#documentation>

## Install

macOS and Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/tinybrowser-dev/tinybrowser/main/install.sh | sh
```

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/tinybrowser-dev/tinybrowser/main/install.ps1 | iex
```

npm:

```sh
npx tinybrowser --help
npx tinybrowser daemon start

# or install globally
npm install -g tinybrowser
```

WebAssembly SDK:
