---
repo: "ertyased/comfyui-anima-studio"
name: "comfyui-anima-studio"
description: "A ComfyUI control page for generating with Anima models: prompts, lists, LoRA library, detailer, inpaint, upscale. English and Russian."
readmeQualityOk: true
url: "https://github.com/ertyased/comfyui-anima-studio"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [72]
stars: 22
forks: 2
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-12T10:41:25Z"
lastCommitAt: "2026-12-14T19:53:55Z"
lastReleaseAt: "2026-12-14T19:55:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 16
maintainers: ["ertyased"]
openGraphImageUrl: "https://opengraph.githubassets.com/488d3553c6a8254ac615126b2f6d11e2e487b6aa44b79e803c94fe3e66990d80/ertyased/comfyui-anima-studio"
---

# Anima Studio

A control page for [ComfyUI](https://github.com/comfyanonymous/ComfyUI) built for the Anima
models: prompts with lists and templates, a LoRA library, a detailer, inpaint, upscale and
more, on one page at `http://127.0.0.1:8188/anima-studio`. It queues graphs through the
ComfyUI API, so no ComfyUI tab has to be open.

Languages: English and Russian ([README по-русски](https://github.com/ertyased/comfyui-anima-studio/blob/HEAD/README.ru.md)). A language is added with one
file, see [docs/development.md](https://github.com/ertyased/comfyui-anima-studio/blob/HEAD/docs/development.md).

## Install

Put the folder into `ComfyUI/custom_nodes` (or install it from ComfyUI Manager when it is
listed there), install the one dependency with the Python of ComfyUI and restart ComfyUI:

```
<ComfyUI>/.venv/Scripts/python -m pip install -r requirements.txt
```

(`onnxruntime` is needed only for booru tags; everything else works without it.)
