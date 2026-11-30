---
repo: "kostin-ak/ai-autopilot-mcp"
name: "ai-autopilot-mcp"
description: "Desktop autopilot MCP server: Windows UI automation for AI agents with an accessibility-first action layer, HUD overlay, host-input guard and live-measured input paths"
originalDescription: "Desktop autopilot MCP server: Windows UI automation for AI agents with an accessibility-first action layer, HUD overlay, host-input guard and live-measured input paths"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/kostin-ak/ai-autopilot-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["accessibility", "ai-agent", "computer-use", "desktop-automation", "mcp", "model-context-protocol", "pyqt6", "sendinput", "ui-automation", "windows"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-11-18T19:17:25Z"
lastCommitAt: "2026-11-30T19:32:16Z"
lastReleaseAt: "2026-11-29T06:50:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 50
maintainers: ["kostin-ak"]
openGraphImageUrl: "https://opengraph.githubassets.com/de41f98b8703a4d40ec4372ccf755fa36c8eba3dac6d3896ff61e3460c74ba9d/kostin-ak/ai-autopilot-mcp"
---

# AI Desktop Autopilot

MCP gateway and background daemon for controlling the Windows desktop. The daemon observes windows via UI Automation and falls back to pixels and OCR only where there is no tree; the agent gets 42 tools, and the operator sees every action on screen.

The project is in beta: the tool interface may change between releases. Windows 10 2004+ and Windows 11, Python 3.11–3.13 are supported.

## Architecture

Two processes communicate over a local WebSocket `127.0.0.1:8765`:

- **daemon** (`autopilot-daemon`) — screen capture, UIA, input, HUD, protection and tracing;
- **MCP gateway** (`autopilot-mcp`) — registers tools and validates arguments.

Overlays are drawn with `WDA_EXCLUDEFROMCAPTURE`: the operator sees the frame and highlighting, while the agent sees only application content.

## Installation

```powershell
install.bat
start_daemon.bat
```

`install.bat` creates `.venv` and installs the project with the `win32` extras. Manually:

```powershell
python -m venv .venv
.venv\Scripts\python.exe -m pip install -e ".[win32]"
```
