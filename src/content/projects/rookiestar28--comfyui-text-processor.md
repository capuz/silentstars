---
repo: "rookiestar28/ComfyUI_Text_Processor"
name: "ComfyUI_Text_Processor"
description: "The ultimate text processing suite for ComfyUI. Now features Batch Cleaning, LLM Parsing, Dynamic Wildcards, Image and Logic Tools for sophisticated automation."
readmeQualityOk: true
url: "https://github.com/rookiestar28/ComfyUI_Text_Processor"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["comfyui", "comfyui-custom-node", "comfyui-nodes", "text-editor", "toolkit"]
stars: 20
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 2
createdAt: "2025-11-14T19:50:54Z"
lastCommitAt: "2026-12-29T13:52:17Z"
lastReleaseAt: "2026-12-22T19:49:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 63
maintainers: ["rookiestar28", "dependabot[bot]", "Spagles"]
openGraphImageUrl: "https://opengraph.githubassets.com/6a97bff221b8be2932f99246756f6fe8d16ba47e8c613e53f1aaed0f7f1ecdb4/rookiestar28/ComfyUI_Text_Processor"
---

# ComfyUI Text Processor

An advanced automation toolkit with 23 production nodes for text processing, reusable storage, dynamic prompts, seed orchestration, image and mask workflows, composition, and export.

---

- New operations `insert between`, `insert before start text`, and `insert after start text`
  add the text of the new `insert_text` field at the first match and keep all other text.
- Saved workflows and API prompts keep working, and every value stays in its field.
- Host tooltips now cover all 183 visible inputs across 23 nodes.

- `Base64 to Image` has new optional inputs and four new outputs: an image connected to `encode_image` is given out as
  base64 text, as a data URI, and with its MIME type, in PNG, JPEG, or WEBP.
- Decoding is unchanged, and saved workflows give the same results.

- `Advanced Image Loader` has a new `folder` mode: every queued prompt loads the next image of a folder, either in
  random order without repeats or by file name.
- A new `filename` output gives the name of the loaded file.
- The folder must be one of the [allowed image folders](#allowed-image-folders).
