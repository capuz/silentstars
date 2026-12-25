---
repo: "probex-embedded/probex-insight"
name: "probex-insight"
description: "Open-source ELF debugger workbench for Arm Cortex-M, RISC-V & WCH — Desktop (Tauri) & WebUSB/WASM, Live Scope, RTOS awareness, Flash breakpoints & MCP"
originalDescription: "Open-source ELF debugger workbench for Arm Cortex-M, RISC-V & WCH — Desktop (Tauri) & WebUSB/WASM, Live Scope, RTOS awareness, Flash breakpoints & MCP"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/probex-embedded/probex-insight"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [68, 26]
topics: ["cortex-m", "data-scope", "debugger", "desktop-application", "risc-v", "segger-rtt", "systemview", "wch", "webui", "rtos-awareness"]
stars: 9
forks: 1
openIssues: 3
closedIssues: 7
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-12-17T02:52:00Z"
lastCommitAt: "2026-12-25T03:56:48Z"
lastReleaseAt: "2026-12-25T00:21:19Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 56
maintainers: ["helloeagleyang", "HelloEagle2018"]
openGraphImageUrl: "https://opengraph.githubassets.com/9407e9167ecfa1ddd51c21997c6c2825c6b48748ea6b2f0af018b06b4298643a/probex-embedded/probex-insight"
discussionCount: 0
---

---

## First debugging session

Desktop and WebUI can both debug HPMicro RV32, Arm Cortex-M, and experimental WCH RISC-V. When you need live GDB or MCP, choose Desktop.

Connect a ProbeX OB, Lite, or Plus. In the top bar, select the probe, board, or chip, then check the interface and frequency. Based on the firmware and target you want to debug, choose one entry point.

| What you want to do | Which button to click |
| --- | --- |
| Debug firmware already on the board (HPMicro / Cortex-M) | **Attach to target**. Targets that support direct attach are not downloaded, reset, or actively halted. If the target is bound to a debug script, **Connect and halt** and **Download and debug** run the script automatically. Some scripts make direct attach unavailable. |
| Debug WCH RISC-V (experimental) | **Connect and halt** (SDI / RVSWD). Initialization requires writing the debug configuration. Non-disruptive attach is not supported, and GDB, data watchpoints, reset, and Flash breakpoints are not yet available. |
