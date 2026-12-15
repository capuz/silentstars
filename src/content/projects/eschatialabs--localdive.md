---
repo: "EschatiaLabs/localdive"
name: "localdive"
description: "The open source alternative to OpenAI Skydive: audio computer use for Mac, Windows and Linux, all on your machine. Talk to your computer. A decision model picks each action, Deixis points and clicks, Moonshine listens, VoxCPM or another local voice talks back, and a language model answers when you want one. Use all four parts or only the clicker."
readmeQualityOk: true
url: "https://github.com/EschatiaLabs/localdive"
homepage: "https://localdive.mertkayacs.com"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-agent", "computer-use", "desktop-automation", "gui-agent", "linux", "local-ai", "local-llm", "macos", "mcp", "mcp-server"]
stars: 140
forks: 17
openIssues: 41
closedIssues: 0
watchers: 8
contributors: 1
recentReleases: 1
createdAt: "2026-12-15T01:30:06Z"
lastCommitAt: "2026-12-15T15:04:24Z"
lastReleaseAt: "2026-12-15T11:14:00Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "under_pressure"]
healthScore: 60
undervaluedScore: 23
maintainers: ["mertkayacs"]
openGraphImageUrl: "https://opengraph.githubassets.com/8146834539f820b0567a5d09ea31bc9bacefb1ffc869ef241f975e02d3368f2f/EschatiaLabs/localdive"
discussionCount: 6
---

## Quick start

Install and start [Ollama](https://ollama.com) 0.12.11 or newer for the default model profiles. The decider reads first-token logprobs. Then install localdive.

### macOS and Linux

```sh
brew install eschatialabs/tap/localdive
```

### Windows

```powershell
scoop bucket add eschatialabs https://github.com/EschatiaLabs/scoop-bucket
scoop install localdive
```

### Any OS with uv

```sh
uv tool install "localdive[all] @ git+https://github.com/EschatiaLabs/localdive"
```

### Any OS with pipx

```sh
pipx install "localdive[all] @ git+https://github.com/EschatiaLabs/localdive"
```

PyPI and npm packages are coming.

Review the recommended profile and approve its model downloads:

```sh
localdive setup
```

Start the assistant once:

```sh
localdive up
```

Enable Start at login from the tray or menu bar, or run:

```sh
localdive autostart enable
```

It stays in the background and keeps listening, like Skydive. Closing the bar hides it. Use the tray or menu bar icon to show it again, mute the microphone, turn voice replies on or off, enable Start at login, or quit.

Then try a task:
