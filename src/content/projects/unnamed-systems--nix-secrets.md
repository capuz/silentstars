---
repo: "unnamed-systems/nix-secrets"
name: "nix-secrets"
description: "A postmodern secrets manager for NixOS [maintainer=@BANanaD3V,@yunfachi]"
readmeQualityOk: true
url: "https://github.com/unnamed-systems/nix-secrets"
homepage: "http://nix-secrets.unnamed.systems/"
language: "Nix"
languages: ["Nix", "Rust"]
languagePcts: [60, 37]
topics: ["age", "nix", "nix-flake", "nixos", "rust", "secrets", "secrets-management", "security", "security-tools", "nixos-config"]
stars: 215
forks: 11
openIssues: 25
closedIssues: 28
watchers: 5
contributors: 6
recentReleases: 0
createdAt: "2026-07-20T15:41:16Z"
lastCommitAt: "2026-12-28T14:18:26Z"
status: "thriving"
tags: []
healthScore: 81
undervaluedScore: 26
maintainers: ["yunfachi", "BANanaD3V", "ethanolmethanol"]
openGraphImageUrl: "https://opengraph.githubassets.com/86d43ec13ed0c0da12eac6d9f1a22b59c510d4d79223d9feba39cf14b1dc2c29/unnamed-systems/nix-secrets"
---

`nix-secrets` is a lightweight and simple to use secret management solution for
NixOS, Home Manager, nix-darwin, and Hjem. It provides a module that
automatically installs the `nix-secrets` CLI, allowing you to manage encrypted
secrets directly through the Nix module system.

Secrets are encrypted using [age](https://age-encryption.org/v1), a modern and
simple encryption format.

## Advantages

Compared to existing solutions such as `sops-nix` and `agenix`, `nix-secrets`
offers several advantages:

- Entirely managed in the nix module system. No need for `.sops.yaml` or
  standalone `secrets.nix`.
- Supports templates, placeholders and generators.
- Aims to be as atomic as possible with no intermediate state. No imperative
  bash scripts.
- Utilizes built-in age asymmetrical encryption, resulting in no public keys
  being present in encrypted files unlike `sops-nix` or `agenix`.
- Small binary and closure size. The `nix-secrets` binary is less than 2 Mb,
  compared to `sops` being over 50 Mb, for example.

## Quick Installation

Add `nix-secrets` to your flake inputs:
