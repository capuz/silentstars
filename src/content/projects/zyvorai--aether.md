---
repo: "zyvorai/Aether"
name: "Aether"
description: "Universal runtime control plane — one YAML spec for Podman, Kubernetes, and KubeVirt. Deploy, score, migrate, and operate without lock-in."
readmeQualityOk: true
url: "https://github.com/zyvorai/Aether"
homepage: "https://zyvorai.github.io/Aether/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [57, 36]
topics: ["aether", "apache-2", "containers", "control-plane", "devops", "kubernetes", "kubevirt", "migration", "open-source", "podman"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-04-12T17:33:15Z"
lastCommitAt: "2026-12-25T10:57:40Z"
lastReleaseAt: "2026-12-07T10:41:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 60
maintainers: ["ssahani", "zyvorbot1"]
openGraphImageUrl: "https://opengraph.githubassets.com/3bf4dc2a34817a894a50ed3ce21626440dab81a317563d244b52767163747587/zyvorai/Aether"
fundingLinks: ["CUSTOM:https://rzp.io/rzp/utwdYh3"]
---

[Quickstart](#quickstart) &nbsp;·&nbsp; [Documentation](https://zyvorai.github.io/Aether/documentation/) &nbsp;·&nbsp; [Overview](https://github.com/zyvorai/Aether/blob/HEAD/docs/OVERVIEW.md) &nbsp;·&nbsp; [Website](https://zyvorai.github.io/Aether/)

Aether takes one workload file, deploys it, shows what each runtime would ignore, moves it between runtimes and watches it afterwards. The screenshot is the real dashboard with sample data.

> **Important**
>
> Aether is **source-available, not open source**. Under the [Zyvor Production Licence v2.0](https://github.com/zyvorai/Aether/blob/HEAD/LICENSE), a paid Order is required before you copy, build, install, run, modify or deploy it, whatever the purpose. A 30-day trial is available on request from [sales@zyvor.dev](mailto:sales@zyvor.dev) (a paid evaluation Order at no charge). See [Licence and pricing](#licence-and-pricing).

## Quickstart

On Linux or macOS with `git`, a C compiler, stable Rust, Node.js 24 and Podman. There are no released binaries, so build from source.
