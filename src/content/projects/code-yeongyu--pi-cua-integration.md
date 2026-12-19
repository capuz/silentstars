---
repo: "code-yeongyu/pi-cua-integration"
name: "pi-cua-integration"
description: "Cua (trycua/cua) computer-use integration extension for the pi/senpi coding agent"
readmeQualityOk: true
url: "https://github.com/code-yeongyu/pi-cua-integration"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [65, 33]
stars: 10
forks: 6
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-05-13T09:57:08Z"
lastCommitAt: "2026-12-19T09:28:52Z"
lastReleaseAt: "2026-09-24T07:03:40Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 84
undervaluedScore: 66
maintainers: ["stevenahhh", "code-yeongyu", "doribot-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/050ac3f6fb955eadd5158f844fe3128f965d9587a07972b242f440d8b2b76053/code-yeongyu/pi-cua-integration"
---

# pi-cua-integration

Cua ([trycua/cua](https://github.com/trycua/cua)) computer-use integration for the [pi coding agent](https://github.com/badlogic/pi-mono/tree/main/packages/coding-agent).

`pi-cua-integration` exposes Cua sandboxes (local Docker / QEMU / Lume / Tart and optional cloud) plus unsandboxed `Localhost` host control as Pi tools and skills. **Local mode is the default.** No Cua account is required to use it.

## Modes

| Mode        | Where actions run               | Sandbox | Needs API key | Runtimes                            |
|-------------|---------------------------------|---------|---------------|-------------------------------------|
| `local` ★   | Local container or VM           | yes     | no            | Docker (XFCE/Kasm), QEMU, Lume, Tart |
| `localhost` | Your host machine               | no      | no            | cua-auto (pynput + Pillow/AppKit)    |
| `cloud`     | cua.ai-hosted VM                | yes     | `CUA_API_KEY` | Cua cloud regions                    |

★ default. If `mode: "cloud"` is selected but `CUA_API_KEY` is missing, the extension falls back to `local` with a warning.
