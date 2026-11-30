---
repo: "rahmanef63/mso"
name: "mso"
description: "Browser-based graphical shell and control plane for a Linux server you own — real terminal, file manager, live metrics and BYOK AI in one mobile-first workspace. Next.js 16 · React 19 · node-pty · Tailwind v4 · shadcn/ui. Public alpha, self-hosted."
readmeQualityOk: true
url: "https://github.com/rahmanef63/mso"
homepage: "https://manef.dev/mso/demo"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [66]
topics: ["file-manager", "nextjs", "self-hosted", "shadcn-ui", "terminal", "vps", "web-desktop", "homelab", "mobile-first", "pty"]
stars: 107
forks: 17
openIssues: 2
closedIssues: 6
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-05-29T17:44:06Z"
lastCommitAt: "2026-11-30T19:28:11Z"
lastReleaseAt: "2026-08-02T10:09:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 33
maintainers: ["rahmanef63", "dependabot[bot]", "official-manef"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1253671303/78365354-879a-4f2a-8be2-4c3aa4b81c8a"
discussionCount: 1
---

## See it work
**Live public demos (mock data only, no host access):** [Interactive preview (`Desktop` / `Tablet` / `Phone`)](https://manef.dev/mso/demo) · [Full standalone workspace (`mso.manef.dev`)](https://mso.manef.dev/)

| Your server, visually | Your tools, in the terminal |
|---|---|
|  |  |

## Now in Rust + Svelte 5
Next.js and React have been completely removed. MSO now ships a **598 KiB** zero-crate Rust shell host (`rust-shell/`, ~2.6 MiB idle RSS, native `/proc` telemetry and jailed `fs` reads), a **Svelte 5** static cockpit (`frontend/svelte/`, 140 KiB cold first-load JS), and a zero-Next Web Fetch API/MCP backend ([architecture & benchmarks](https://github.com/rahmanef63/mso/blob/HEAD/docs/RUST-SHELL-PLAN.md)).
