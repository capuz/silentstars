---
repo: "figurophobia/gore"
name: "gore"
description: "Godot RE toolkit: turn any Godot game (PCK/EXE) into an openable Godot project, with automatic encryption key recovery"
readmeQualityOk: true
url: "https://github.com/figurophobia/gore"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["cli", "decompilation", "game-modding", "gdscript", "godot", "godot-engine", "pck", "reverse-engineering", "rust"]
stars: 74
forks: 5
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 9
createdAt: "2026-10-21T15:27:48Z"
lastCommitAt: "2026-12-29T00:11:59Z"
lastReleaseAt: "2026-11-05T18:59:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 63
undervaluedScore: 19
maintainers: ["figurophobia"]
openGraphImageUrl: "https://opengraph.githubassets.com/be17f9f3100447c12ecd16b1f3a1e31d58350c8416fbfc400c87fdd7a7be170e/figurophobia/gore"
---

**Godot Reverse Engineering toolkit** — turn any Godot game into an openable Godot project.

`gore` finds the Godot pack inside a game (standalone `.pck`, self-contained `.exe`/`.x86_64`,
or a pack appended to the binary), **recovers the pack encryption key automatically** when the
game uses one, extracts and decrypts the contents, and hands the result over to
[GDRE Tools][gdre] for full project recovery (decompiled GDScript, converted textures, import
files, `project.godot`).

One command, from a binary you downloaded to a project you can open in the Godot editor:

```bash
gore recover "C:\Games\My Game\game.exe" -o ./recovered
gore recover ./game.pck -o ./recovered
```

[gdre]: https://github.com/GDRETools/gdsdecomp

---

## What it looks like

`gore info` tells you everything about the pack without unpacking it:
