---
repo: "caoxing9/nsh-shadcn"
name: "nsh-shadcn"
description: "shadcn/ui for Rust and native apps: every shadcn component, same classes and look, drawn with native views on macOS, iOS, Android, Windows, Linux and the web (NSH)"
readmeQualityOk: true
url: "https://github.com/caoxing9/nsh-shadcn"
homepage: "https://caoxing9.github.io/nsh-shadcn/"
language: "HTML"
languages: ["HTML", "Rust"]
languagePcts: [67, 29]
topics: ["native-ui", "nsh", "rust", "shadcn", "ui-components", "android", "component-library", "cross-platform", "design-system", "desktop"]
stars: 29
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-11-26T11:28:25Z"
lastCommitAt: "2026-12-25T03:51:57Z"
lastReleaseAt: "2026-12-24T07:08:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 49
maintainers: ["caoxing9"]
openGraphImageUrl: "https://opengraph.githubassets.com/143cd7c3e8faed450ec0d1890ce96f5c0488959d3af171243c542ce29b8ec070/caoxing9/nsh-shadcn"
---

# nsh-shadcn

[shadcn/ui](https://ui.shadcn.com) for [NSH (Native Shell)](https://nsh.dev), in Rust: the same components, variants,
sizes and look, drawn with native views on macOS, iOS, Android, Windows, Linux and the web.

It is an [nshm](https://nsh.dev/docs/nshm.md): one Rust crate that a Rust app calls and a TSX app imports.

**Live demo and docs: <https://caoxing9.github.io/nsh-shadcn/>**: every component running in the browser on NSH's web
runtime, with how to use it.

> Status: every component of shadcn/ui's new-york-v4 registry except `form` (it is react-hook-form), each checked
> against shadcn's own rendering in light and dark. See [DESIGN.md](https://github.com/caoxing9/nsh-shadcn/blob/main/DESIGN.md) for how a component is ported and
> verified, and each component's module doc for where NSH differs from the browser.

## Start an app

```sh
curl -fsSL https://caoxing9.github.io/nsh-shadcn/new.sh | sh -s my-app
cd my-app && nsh run
```
