---
repo: "iamahsanmehmood/openskp"
name: "openskp"
description: "Open-source SketchUp (.skp) reader, writer, and converter - parse, create, and edit .skp files; export to GLB, OBJ, STL, PLY, DXF, IFC4, and Fragments. Python, TypeScript, .NET, Dart, C++, and Rust."
readmeQualityOk: true
url: "https://github.com/iamahsanmehmood/openskp"
homepage: "https://openskp.com"
language: "Python"
languages: ["Python"]
languagePcts: [23]
topics: ["3d", "bim", "cad", "glb", "gltf", "open-source", "parser", "python", "reverse-engineering", "sketchup"]
stars: 235
forks: 89
openIssues: 20
closedIssues: 130
watchers: 3
contributors: 51
recentReleases: 0
createdAt: "2026-06-18T06:04:59Z"
lastCommitAt: "2026-12-22T12:58:29Z"
lastReleaseAt: "2026-07-30T04:33:39Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 97
undervaluedScore: 32
maintainers: ["iamahsanmehmood", "dependabot[bot]", "vantruong-dang"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e87cbabbf87a2bc1ca751dcb6b118d20a5943fb233eec0ebec05934b7b01faf/iamahsanmehmood/openskp"
discussionCount: 9
---

**English** · [Português (Brasil)](https://github.com/iamahsanmehmood/openskp/blob/HEAD/README.pt-BR.md) · [日本語](https://github.com/iamahsanmehmood/openskp/blob/HEAD/README.ja.md) · [Español](https://github.com/iamahsanmehmood/openskp/blob/HEAD/README.es.md)

# OpenSKP

**Read, write and convert SketchUp `.skp` files. No SketchUp, no SDK, no license key.**

Python · TypeScript · .NET · Dart · C++ · Rust

### [Try it in your browser](https://iamahsanmehmood.github.io/openskp/) · [Documentation](https://iamahsanmehmood.github.io/openskp/docs/) · [openskp.com](https://openskp.com) · [Discussions](https://github.com/iamahsanmehmood/openskp/discussions)

```bash
pip install openskp
```

```python
from openskp import SkpFile
from openskp.export import glb

skp = SkpFile.open("house.skp")
model = skp.parse()                  # layers, components, faces, materials, scenes ...
glb.export(skp, "house.glb")         # ... or OBJ, STL, PLY, DXF, IFC4 and JSON
```

The same in [TypeScript](#-typescript--javascript), [.NET](#-net--c), [Dart](#-dart--flutter), [C++](#%EF%B8%8F-c17--cmake) and [Rust](#-rust).
