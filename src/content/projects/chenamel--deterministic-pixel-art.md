---
repo: "Chenamel/deterministic-pixel-art"
name: "deterministic-pixel-art"
description: "Editable pixel-art PNGs for AI agents and game developers: sprites, UI, named atlases, precise edits and verified pixel changes."
readmeQualityOk: true
url: "https://github.com/Chenamel/deterministic-pixel-art"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["agent-skills", "ai-agents", "codex", "game-development", "pillow", "pixel-art", "python", "sprite-sheet", "sprites", "dsh-plugin"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-20T16:37:53Z"
lastCommitAt: "2026-12-04T04:38:06Z"
lastReleaseAt: "2026-11-14T17:33:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 46
maintainers: ["Chenamel"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1427293966/d2df6b29-87ea-4cdd-b31f-794b4cc255c9"
discussionCount: 1
---

# Deterministic Pixel Art

[简体中文](https://github.com/Chenamel/deterministic-pixel-art/blob/HEAD/README.zh-CN.md) · [MIT](https://github.com/Chenamel/deterministic-pixel-art/blob/HEAD/LICENSE) · [Releases](https://github.com/Chenamel/deterministic-pixel-art/releases) · [AI Install Guide](https://github.com/Chenamel/deterministic-pixel-art/blob/HEAD/INSTALL.md) · [Changelog](https://github.com/Chenamel/deterministic-pixel-art/blob/HEAD/CHANGELOG.md)

**Let AI agents draw crisp, hard-edged pixel art—and edit only the part you asked to change.**

Create game icons, sprites, inventory UI, and multi-item sprite sheets that always come back with editable sources, native-size PNGs, and enlarged previews.

- **Hard-edged native grids, never AI blur:** Direct integer grids and drawing primitives with exact nearest-neighbor scaling.
- **Editable source alongside every PNG:** Every generated asset keeps its JSON v1 spec (`grid`, `draw`, or `atlas`) for deterministic iteration.
- **Zero-drift scoped edits:** Atomic `patch-grid`, `patch-draw`, and `png-native` updates modify only declared regions or palette entries—surrounding pixels and alpha stay untouched.
