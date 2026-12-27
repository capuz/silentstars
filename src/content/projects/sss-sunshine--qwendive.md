---
repo: "SSS-Sunshine/QwenDive"
name: "QwenDive"
description: "Full-duplex edge-speech + vision + Windows UIA desktop co-pilot powered by Qwen4-35B-A3B-FP8"
readmeQualityOk: true
url: "https://github.com/SSS-Sunshine/QwenDive"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["computer-use-agent", "desktop-copilot", "full-duplex", "qwen", "sensevoice", "vllm", "voice-assistant", "windows-uia", "desktop-agent", "multimodal"]
stars: 250
forks: 39
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-12-26T10:37:48Z"
lastCommitAt: "2026-12-27T15:29:03Z"
status: "newborn"
tags: ["needs_contributors"]
healthScore: 80
undervaluedScore: 10
maintainers: ["SSS-Sunshine", "T4mako", "Boxjod"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e549f1aafce20feb09c4dcc0436c18f92be601e35dda3bc5672bca28294862d/SSS-Sunshine/QwenDive"
---

**QwenDive is a Windows copilot you can interrupt.** Press `Alt+D`, circle a button, and ask what it does. QwenDive shows an explanation beside it. While a task runs, you can correct the target, say stop, or queue the next step.

| Advantage | How it works |
| --- | --- |
| Talk while it works | On-device recognition keeps listening in Chinese and English with mid-sentence partial prefill, auto-scaling up to 8 parallel inference lanes (`QWENDIVE_MAX_LANES`), and shared cross-lane context (`SharedDuplexContext`), so you can ask new questions while another task acts or streams. |
| Windows power-user OS interface | High-level semantic primitives (`click_text` via built-in Windows WinRT OCR, `window_op`, `browser_op`, `system_op` / `ms-settings:*`), local Start Menu app discovery, dynamic per-app Windows skill playbooks, Alt+Tab-grade foreground activation, and UIPI detection with one-click UAC elevation — teaching unmodified open-weight VLMs to operate Windows reliably. |
