---
repo: "german-krasnikov/unity-biome-mcp"
name: "unity-biome-mcp"
description: "Inspect Unity scenes, edit GameObjects, and run playtests from an MCP client or chat inside the editor."
readmeQualityOk: true
url: "https://github.com/german-krasnikov/unity-biome-mcp"
homepage: "https://german-krasnikov.github.io/unity-biome-mcp/"
language: "C#"
languages: ["C#", "Python"]
languagePcts: [56, 43]
topics: ["mcp", "model-context-protocol", "unity", "unity-editor", "csharp", "editor-automation", "playtesting", "python"]
stars: 34
forks: 5
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-02T07:04:01Z"
lastCommitAt: "2026-12-05T12:28:21Z"
lastReleaseAt: "2026-06-16T22:00:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 45
maintainers: ["german-krasnikov", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b7e922d84a21cd8dd6323181eb78c3d02166bfad55a930e77c676e397e4b29b/german-krasnikov/unity-biome-mcp"
discussionCount: 0
---

# Unity Biome MCP

Inspect and edit Unity scenes from your terminal with `ubiome`. The same tools
are available to MCP clients and in-editor chat.

## Read your scene from the terminal

**Claude Desktop** · Illustrated conversations using the same recorded Unity results.

With the [Unity plugin installed](#quick-start) and your project open outside
Prefab Mode, run:

```sh
ubiome get_scene_tree depth=2
```

Output from the included SampleScene (first six lines; references vary by session):

```text
Main Camera &asK
Global Light 2D &asW
House &axs
│  ├─ Floor &arq
│  ├─ WallBack &axC
│  ├─ WallFrontL &ato
```

[Read the full transcripts for all five tasks](https://github.com/german-krasnikov/unity-biome-mcp/blob/HEAD/docs/terminal/index.md).

Install the CLI once with [uv](https://docs.astral.sh/uv/) and Git:

```sh
uv tool install 'git+https://github.com/german-krasnikov/unity-biome-mcp.git@master#subdirectory=server'
```

You can check the command before opening Unity:

```console
$ ubiome get_scene_tree depth=2 --dry-run
[dry-run] get_scene_tree {'depth': 2}
```
