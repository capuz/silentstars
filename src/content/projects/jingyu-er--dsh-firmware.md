---
repo: "JingYu-er/dsh-firmware"
name: "dsh-firmware"
description: "DSH plugin: an end-to-end firmware development toolkit for multiple MCU families (STM32 supported today) — environment checks, .ioc configuration, project generation, building, flashing, debugging, and live monitoring"
originalDescription: "DSH 插件：面向多芯片的固件开发全流程工具（当前支持 STM32）——环境探测、.ioc 配置、工程生成、编译、烧录、调试与实时观测 | DSH plugin: an end-to-end firmware development toolkit for multiple MCU families (STM32 supported today) — environment checks, .ioc configuration, project generation, building, flashing, debugging, and live monitoring"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/JingYu-er/dsh-firmware"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [73, 26]
topics: ["cortex-m3", "deepseek-harness", "dsh", "dsh-plugin", "dsh-plugins", "openocd", "stm32", "stm32cubemx"]
stars: 44
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-22T11:43:37Z"
lastCommitAt: "2026-12-22T10:39:23Z"
lastReleaseAt: "2026-11-21T10:36:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 39
maintainers: ["JingYu-er"]
openGraphImageUrl: "https://opengraph.githubassets.com/5dc234fc4d7a6901a55a03f6b179eba120872ffe5e6d3c6afb3babf27e99ca4b/JingYu-er/dsh-firmware"
---

# dsh-firmware

`dsh-firmware` is a plugin for the [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) aimed at multi-chip firmware development. STM32 is fully supported today: 41 native capabilities, 7 slash commands, and the `stm32-workflow` SKILL shipped with the package. It hands the chain "toolchain detection → create project → edit `.ioc` (including clocks) → generate code → build → flash → debug → read back registers" to the model to execute. It also offers serial interaction (Windows) and an in-session "debug console" panel.
