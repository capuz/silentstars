---
repo: "erfan114/shader-generator"
name: "shader-generator"
description: "A library to generate GLSL shaders for WebGL with JS/TS"
readmeQualityOk: true
url: "https://github.com/erfan114/shader-generator"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["glsl", "glsl-generator", "javascript-library", "typescript-library", "typescript"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-25T07:03:11Z"
lastCommitAt: "2026-12-25T03:56:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 30
maintainers: ["erfan114"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1345801187/20006482-923f-493f-a4b0-a6b6a59616b7"
---

# GLSL Generator

A utility library for generating GLSL shader source code programmatically.

> **Caution**
>
> **This library is still in development and is not safe for production use.**
>
> The API and implementation are actively evolving and may contain breaking changes, bugs, or incomplete functionality. Use it for experimentation and development only.

## Overview

The main idea of this library is to let you build shaders using code while supporting both **GLSL ES 1.00** and **GLSL ES 3.00**.

Instead of writing separate shader source code for different WebGL versions, you can describe your shader using the library's **TypeScript generator API** and then choose the target compiler.

```text
Builder
   │
   ▼
Choose Compiler
   │
   ├── GLSL ES 1.00
   └── GLSL ES 3.00
   │
   ▼
Generated GLSL Source
```

This allows the same shader definition to be compiled into different GLSL versions while the compiler handles version-specific syntax and compatibility.
