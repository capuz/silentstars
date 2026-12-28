---
repo: "sivchari/golance"
name: "golance"
description: "A memory-bounded LSP server for Go monorepos"
readmeQualityOk: true
url: "https://github.com/sivchari/golance"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 17
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-28T09:24:03Z"
lastCommitAt: "2026-12-28T13:33:01Z"
lastReleaseAt: "2026-09-01T05:42:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 45
maintainers: ["sivchari"]
openGraphImageUrl: "https://opengraph.githubassets.com/5fe4c9fd983b1bbb5d0513913e60ed9baf8f659805b2dd325cc7a821abeb4081/sivchari/golance"
---

# golance

A memory-bounded LSP server for Go, built for large monorepos.

golance keeps its resident memory independent of workspace size. It indexes
the whole workspace once, persists the analysis to disk (content-hash keyed,
so editor restarts never re-index), and answers cross-reference queries by
reading the on-disk index on demand. While you edit, the package you are
editing is type-checked, with dependencies resolved from export data, and the
workspace packages importing it follow at low priority.

Inspired by [rust-glancer](https://rust-glancer.github.io/blog/hello-world/)'s
frozen-analysis design, reusing Go's own `go/parser` + `go/types` for
correctness. Successor to [gopls-lazy](https://github.com/sivchari/gopls-lazy).

Status: under active development, not yet usable. See `plan-feat-v0.1.md`.

## Nix

Add golance as an input to your dotfiles flake.

```nix
inputs.golance.url = "github:sivchari/golance";
```

Add this module to your Home Manager modules list where `inputs` is in scope.

```nix
({ pkgs, ... }: {
  home.packages = [ inputs.golance.packages.${pkgs.stdenv.hostPlatform.system}.golance ];
})
```
