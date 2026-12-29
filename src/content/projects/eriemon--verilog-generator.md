---
repo: "Eriemon/verilog-generator"
name: "verilog-generator"
description: "Agent skill for Verilog-2001 RTL generation and FPGA design workflows."
readmeQualityOk: true
url: "https://github.com/Eriemon/verilog-generator"
language: "Python"
languages: ["Python"]
languagePcts: [81]
topics: ["agent-skill", "eda", "fpga", "hardware-generation", "rtl", "verilog", "claude-skills", "codex-skills", "deepseek-harness-skills", "gemini-skills"]
stars: 404
forks: 29
openIssues: 0
closedIssues: 0
watchers: 6
contributors: 1
recentReleases: 0
createdAt: "2026-05-08T14:04:10Z"
lastCommitAt: "2026-12-29T12:01:18Z"
lastReleaseAt: "2026-08-12T17:40:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 15
maintainers: ["Eriemon"]
openGraphImageUrl: "https://opengraph.githubassets.com/9758a887e1ebfc113cf8d27b1e1e6043e74f4fa9755ffa3a6712181e524b1f80/Eriemon/verilog-generator"
discussionCount: 0
---

把设计意图交给 AI，先看行为预览，再获得可以检查和验证的结果。

Verilog Generator 是一个面向实际 Verilog-2001 工作的 agent skill。它可以根据需求创建模块，解释现有 RTL，补充语义注释，根据真实诊断修复问题，并运行任务真正需要的检查。

## History

| 版本 | 主要变化 |
| --- | --- |
| **v3.7.0**<br>测试版 | 按照用户诉求，增加安路科技、高云半导体、中科亿海微、易灵思、紫光同创、京微齐力、Lattice 和 Microchip 八家 FPGA 厂商工具可独立安装的 EDA 子技能，覆盖工程创建、IP 配置、仿真、时序及板级调试。同时支持按需调用 AMD/Xilinx 的 Ross AI 技能和 Altera 的 QuartusIQ 技能。需要安装时，用户可请求 Agent 从 AMD/Xilinx 官方仓库或 Altera 官方技能包自动安装所需技能。 |
| **v3.6.0** | 按用户诉求，新增 `generate` 展开块、`function`、`task` 子技能，增强对 Linux 版本的支持，针对 Codex 版本做定制性提效加速适配。 |
| **v3.4.0** | **FPGA 厂商（10 家）**：AMD/Xilinx（赛灵思）、Altera（阿尔特拉）、紫光同创、安路科技、高云、京微齐力、易灵思、中科亿海微、Lattice（莱迪思）、Microchip/Microsemi（微芯/美高森美）。增强了对这些厂商的 FPGA 设计适配。可按器件系列选择**厂商专用原语**，如 AMD/Xilinx 7 系列的 `DSP48E1` 和高云 GW2A 的 `MULT18X18`，并按目标接口核对**引脚和时序约束**。 |
| **v3.3.0** | **DeepSeek Harness** 插件上架 npm。搜索 `dsh-readable-verilog@3.3.0` 即可安装该版本，也可运行 `dsh plugin --profile web add dsh-readable-verilog@3.3.0`。 |
| **v3.2.0** | 为新设计、已有 RTL 排错和优化分别提供工作流，并在生成新设计前检查用户是否已确认规格。按照用户诉求增加了对 **DeepSeek Harness** 任务流程提速、提效的适配。 |
| **v3.1.0** | 改进 RTL 任务调度、时序波形渲染和 WorkBuddy 插件支持。 |
