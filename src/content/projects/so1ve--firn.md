---
repo: "so1ve/firn"
name: "firn"
description: "Nix binary cache index for GHCR with PR overlays, closure-safe GC, and OIDC CI uploads"
readmeQualityOk: true
url: "https://github.com/so1ve/firn"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
stars: 6
forks: 0
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 9
createdAt: "2026-11-22T18:47:24Z"
lastCommitAt: "2026-12-08T13:43:19Z"
lastReleaseAt: "2026-12-08T13:43:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 69
undervaluedScore: 50
maintainers: ["so1ve"]
openGraphImageUrl: "https://opengraph.githubassets.com/972b9ef4fc4480947aa5d0e3b5fcc0569abb7636371631cb4e5fd334018d33f9/so1ve/firn"
fundingLinks: ["CUSTOM:https://afdian.net/@so1ve"]
---

# Firn

Nix binary cache index for GHCR with isolated PR overlays, closure-safe GC, and
keyless GitHub Actions OIDC uploads.

Firn stores only store path metadata and signatures; compressed NAR blobs are stored
in GHCR and transfer directly via 302 redirects.

## Live Example

- **Cache & Dashboard**: [cache.so1ve.dev](https://cache.so1ve.dev)
- **CI Integration**: [so1ve/nur-packages](https://github.com/so1ve/nur-packages)

## Install CLI

```sh
# Run once
nix run github:so1ve/firn -- --help

# Or use nix shell
nix shell github:so1ve/firn
```

In a NixOS or Home Manager flake, add `inputs.firn.url = "github:so1ve/firn"`
and include `inputs.firn.packages.${system}.default` in `environment.systemPackages`.

## Deploy (Cloudflare Workers + D1)

Keep [wrangler.jsonc](https://github.com/so1ve/firn/blob/HEAD/wrangler.jsonc) unmodified so upstream binding and routing
updates merge cleanly. Instance-specific values (`database_id`, custom domains,
`PUBLIC_BASE_URL`, `OWNERS_JSON`) live in GitHub repository variables,
Cloudflare dashboard variables (preserved via `keep_vars: true`), or a
gitignored `wrangler.local.jsonc`.
