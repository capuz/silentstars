---
repo: "loic-roux-404/plateforme"
name: "plateforme"
description: "Automated nix and terraform setup to deploy rke2 with cert-manager and secure access with dex idp and oauth2 proxy"
readmeQualityOk: true
url: "https://github.com/loic-roux-404/plateforme"
homepage: "https://loic-roux-404.github.io/plateforme"
language: "HCL"
languages: ["HCL", "Nix"]
languagePcts: [46, 28]
topics: ["dex", "k8s", "cert-manager", "qemu", "terraform", "nix", "nix-darwin", "nixos"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 14
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2023-02-21T13:03:51Z"
lastCommitAt: "2026-12-10T18:41:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 78
maintainers: ["loic-roux-404"]
openGraphImageUrl: "https://opengraph.githubassets.com/6406236c1e4fe51ac42b3ef0d2109af1a6ff410872ece772bcbbc30d7f1b87a6/loic-roux-404/plateforme"
---

# Plateforme

---

#### [Documentation](https://loic-roux-404.github.io/kube-paas/)

#### [Original tutorial (FR)](https://github.com/esgi-lyon/paas-tutorial/blob/main/docs/index.md)

## Work environment compatibility :

| OS | Status |
| --- | --- |
| Darwin | OK |
| Linux | NO support |

## Quick start — one nix command bootstraps everything

The packaged `paas` CLI embeds the whole distribution: `nix run` it once and
it installs the [example wrapper](https://github.com/loic-roux-404/plateforme/blob/HEAD/example/) — the private repo template that
sets up your **nix-darwin control host** and drives the platform. No
plateforme checkout needed, everything runs from your flake pin.
