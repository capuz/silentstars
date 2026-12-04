---
repo: "LokiSharp/nix-config"
name: "nix-config"
description: "NixOS, nix-darwin, and Home Manager configuration repository for LokiSharp"
originalDescription: "LokiSharp 的 NixOS、nix-darwin 和 Home Manager 配置仓库"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/LokiSharp/nix-config"
language: "Nix"
languages: ["Nix"]
languagePcts: [86]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-08-05T15:48:56Z"
lastCommitAt: "2026-12-04T04:38:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 60
maintainers: ["LokiSharp"]
openGraphImageUrl: "https://opengraph.githubassets.com/4373aa96b5fba7025cb78d7c3fc383e3bcf2cb9e09e3f4d71e6c5f4b9815a512/LokiSharp/nix-config"
---

# nix-config

This is the NixOS, nix-darwin, and Home Manager configuration repository for LokiSharp. NixOS nodes are deployed via Colmena. Host capabilities are driven by structured metadata, and sensitive information is provided through SOPS by a separate private `nix-secrets` repository.

## Node Overview

| Node | Type | Main Purpose |
| --- | --- | --- |
| `Test-NixOS` | test | NixOS canary, DN42 and Loki-Net test node |
| `Server-NixOS` | bare-metal | Home server with application, storage, and monitoring services |
| `VM-NixOS` | vm | NixOS desktop environment |
| `Vultr-JP` | vps | DN42, Loki-Net edge, and anycast DNS |
| `RackNerd-US-NY` | vps | DN42, Loki-Net, and anycast DNS |
| `RackNerd-US-SJ` | vps | DN42, Loki-Net, and anycast DNS |
| `Lycheen-US-SLC` | vps | DN42, Loki-Net, and anycast DNS |
| `MoeDove-TPE` | vps | DN42, Loki-Net, and anycast DNS |
| `OVH-CA-EAST-BHS` | vps | DN42, Loki-Net, anycast DNS, and disk/RAID monitoring |
| `MacbookAir` | darwin | macOS and Home Manager configuration |
