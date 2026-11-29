---
repo: "HaujetZhao/IME-Indicator"
name: "IME-Indicator"
description: "Windows IME Chinese/English status indicator: a colored dot at the caret or mouse pointer shows the current input mode in real time, and it switches automatically when entering an input box | Lightweight Windows IME state indicator — a colored dot at the caret, with auto-switching (Rust, single-file exe)"
originalDescription: "Windows 输入法中英状态指示器：光标/鼠标处彩色小球实时提示中英状态，支持进入输入框自动切换 | Lightweight Windows IME state indicator — a colored dot at the caret, with auto-switching (Rust, single-file exe)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/HaujetZhao/IME-Indicator"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [58, 40]
topics: ["auto-switch", "caret", "chinese", "ime", "indicator", "input-indicator", "input-method", "rust", "tray-application", "win32api"]
stars: 151
forks: 15
openIssues: 9
closedIssues: 4
watchers: 1
contributors: 1
recentReleases: 7
createdAt: "2026-01-02T15:26:44Z"
lastCommitAt: "2026-11-29T12:21:48Z"
lastReleaseAt: "2026-11-29T12:22:15Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 59
undervaluedScore: 34
maintainers: ["HaujetZhao"]
openGraphImageUrl: "https://opengraph.githubassets.com/935f64f4240bb16c40076b17672146730ac52e46447692e8b3b3478734ada0df/HaujetZhao/IME-Indicator"
---

# Input Indicator (IME Indicator)

A lightweight tool that shows the Chinese/English input-method state on Windows in real time. It places small colored dots below the text caret and the mouse pointer to indicate the current mode, aiming for a clean, restrained, yet effective hint.

## Core Features

- **Caret following**: Shows a colored indicator dot below the text caret (works with Notepad, VS Code, Chrome, and other mainstream apps).
- **Mouse following**: Shows the indicator dot next to the mouse pointer, supporting specific cursor shapes (such as I-Beam) and custom-drawn cursors in programs.
- **Auto-switching**: Automatically switches to Chinese when entering an input box and to English when leaving it, which makes shortcuts in PS/AE easier to use. Program names can be matched with wildcards in the config file.
- **Tray menu**: Toggle auto-switching, edit the configuration, and restart the program.
- **Changing settings**: Easily adjust the configuration through `config.toml`.

## Project Structure

This repository contains two implementations:
