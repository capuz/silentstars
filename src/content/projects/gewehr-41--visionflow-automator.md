---
repo: "Gewehr-41/VisionFlow_Automator"
name: "VisionFlow_Automator"
description: "It relies on screen recognition to click on displayed elements or perform keyboard input. I originally wanted to make a script for 追放, but ended up making this."
originalDescription: "依靠屏幕识别来对显示的元素进行点击或执行键盘输入。我是想做追放的脚本的，最后却做出来这个东西。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Gewehr-41/VisionFlow_Automator"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-08-21T15:20:42Z"
lastCommitAt: "2026-12-16T16:23:54Z"
lastReleaseAt: "2026-10-27T13:24:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 52
maintainers: ["Gewehr-41"]
openGraphImageUrl: "https://opengraph.githubassets.com/f5d2846130801480363fd52f0d47213ad1e25f11ea652cdc9d64da4184908269/Gewehr-41/VisionFlow_Automator"
---

# VisionFlow Automator

## Vision-Recognition Automation Script Guide

VisionFlow Automator recognizes PNG templates on the screen or in a specified window, and automatically performs mouse clicks, keyboard input, keyboard movement, and mouse drag operations. It is suited to orchestrating repetitive interface operations into tasks that can be run repeatedly.

> Note: The script will actually move the mouse and send keyboard input. On the first run, turn off the loop and enable only a few steps for testing.
> If the script can recognize elements after startup but cannot perform actions, try launching it as administrator.

## Table of Contents

1. [Feature Overview](#1-功能概览)
2. [Installation and Launch](#2-安装与启动)
3. [First Run](#3-第一次运行)
4. [Interface Operations](#4-界面操作)
5. [Template Images](#5-模板图片)
6. [Tasks and Presets](#6-任务与预设)
7. [Editing Regular Steps](#7-编辑普通步骤)
8. [Special Steps](#8-特殊步骤)
9. [Different Resolutions and Scaling Ratios](#9-不同分辨率和缩放比例)
10. [Files and Global Configuration](#10-文件与全局配置)
11. [FAQ](#11-常见问题)
12. [Safety Recommendations](#12-安全建议)
