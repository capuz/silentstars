---
repo: "terrysimons/glitchygames"
name: "glitchygames"
description: "GlitchyGames is a Python3 native Pygame engine and tool kit that focuses on code readability and ease of use.  It includes a scene manager, enhanced sprite functionality, and enhanced event handling."
readmeQualityOk: true
url: "https://github.com/terrysimons/glitchygames"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 5
forks: 0
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2019-06-17T07:07:48Z"
lastCommitAt: "2026-12-17T05:29:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 81
maintainers: ["terrysimons", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ced48b8553e9679dffe42758421103cb8a033d81a15b7b4af93090d67e2645fd/terrysimons/glitchygames"
---

# GlitchyGames Engine

A Python 3.14+ game engine built on Pygame with an event-driven architecture. Includes Bitmappy, a full-featured pixel art editor with animation support, AI sprite generation, and voice recognition.

## Getting Started

### Prerequisites

- Python 3.15 (the code is also checked to parse and type-check as 3.14, which the browser
  builds run)
- [uv](https://docs.astral.sh/uv/) (recommended package manager)

### Installation

```bash
# Clone the repository
git clone https://github.com/terrysimons/glitchygames.git
cd glitchygames

# Install core dependencies (--all-packages: the workspace members too, every game under
# src/games/ and every app under src/apps/)
uv sync --all-packages

# Install with dev extras (testing, linting, type checking, security scanning)
uv sync --extra dev --all-packages

# Install with documentation extras (MkDocs)
uv sync --extra docs --all-packages

# Install everything: the engine, every game, every app and the dev tools (what development uses)
uv sync --all-extras --all-groups --all-packages
```
