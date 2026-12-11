---
repo: "hookprobe/hookprobe"
name: "hookprobe"
description: "🛡️ Free AI that blocks hackers while you sleep. Runs on cheap hardware. When someone in Tokyo gets attacked, you're protected in 30 seconds. No fees. No experts needed. Just protection. One node's detection → everyone's protection."
readmeQualityOk: true
url: "https://github.com/hookprobe/hookprobe"
homepage: "https://hookprobe.com"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [39, 38]
topics: ["ai-security", "cybersecurity", "ids", "iot-security", "ips", "open-source-security", "siem", "small-business", "soar", "threat-detection"]
stars: 56
forks: 10
openIssues: 3
closedIssues: 187
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-06-22T19:52:52Z"
lastCommitAt: "2026-12-11T19:30:04Z"
lastReleaseAt: "2025-12-07T09:41:18Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 57
maintainers: ["homepods", "hookprobes", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/818765314/cf164606-6677-48e1-88ee-b2f6a5676a87"
fundingLinks: ["GITHUB:https://github.com/hookprobe", "OPEN_COLLECTIVE:https://opencollective.com/hookprobe", "CUSTOM:https://hookprobe.com/pricing"]
discussionCount: 4
---

Current release: <a href="docs/releases/v0.0-26.md"><strong>HookProbe OS v0.0-26 "Zamolxis"</strong></a> (pre-release)

---

## What HookProbe can do

HookProbe OS is designed to put practical security within reach: a local-first security operating
system that can observe a network, identify suspicious activity, connect detections to evidence,
and give an operator one place to understand and control what happens next.

**The operating system is HookProbe OS. SOC is its default workspace. Hardware only unlocks capabilities.**

### Manage it one way, from any client

Every management client talks to the device through **one management interface** (the management
ABI), and one component inside the kernel, **`cfgd`**, is the only thing that writes configuration.

```text
   hsh (native shell, EL0)     Mission Control (web UI)     AI copilot (tools)
              └──────────────────────┼──────────────────────┘
                          management ABI
                                     │
                     cfgd — the single configuration writer
            authenticate · authorize · validate · stage · trial · commit / revert
```
