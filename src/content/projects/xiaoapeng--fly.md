---
repo: "xiaoapeng/fly"
name: "fly"
description: "Provides a one-stop development platform for microcontrollers, including compilation, flashing, debugging, and release packaging."
originalDescription: "为单片机提供一站式开发平台，包括：编译、烧写、调试、发布打包等功能。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xiaoapeng/fly"
language: "Python"
languages: ["Python"]
languagePcts: [73]
stars: 5
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-08-05T13:09:33Z"
lastCommitAt: "2026-12-15T16:59:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 69
maintainers: ["xiaoapeng"]
openGraphImageUrl: "https://opengraph.githubassets.com/ead7ad86c8eef2c7e101809adda1faa0d309f2bc5637ebfc8c8ea476be9311ff/xiaoapeng/fly"
---

# FLY

FLY is a set of firmware build, packaging, flashing, and debugging tools for microcontrollers. It uses CMake for building, Kconfig to select components, and supports cross-compilation on Linux, macOS, and Windows. The project was originally created to maintain the verification examples for [eventhub-os](https://github.com/xiaoapeng/eventhub_os).

| Your situation | Start here |
| --- | --- |
| No development board | [Run the simulation first (recommended)](#快速开始) |
| Have a development board and J-Link | [Use J-Link](#使用-j-link) |
| Need to verify signing, trial boot, and rollback | [Create an application with MCUboot](https://github.com/xiaoapeng/fly/blob/HEAD/docs/guides/mcuboot-workflow.md) |
| Already have a FLY application | [Build an existing application](#构建已有应用) |

## Quick start

Simulate FRDM-MCXN947 Core 0 on your computer with Renode. First run the bare-metal firmware, then change one line of C code and watch the heartbeat speed up. The whole process requires no development board, probe, or IDE.
