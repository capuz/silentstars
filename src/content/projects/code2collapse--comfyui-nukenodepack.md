---
repo: "Code2Collapse/ComfyUI-NukeNodePack"
name: "ComfyUI-NukeNodePack"
description: "Trying to create a custom Nuke Node List for ComfyUI"
readmeQualityOk: true
url: "https://github.com/Code2Collapse/ComfyUI-NukeNodePack"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [66, 34]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-28T18:55:19Z"
lastCommitAt: "2026-12-28T14:39:59Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 49
maintainers: ["Code2Collapse", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/789e695383c850903536ea66af1f65d88d3b56d3c4a071911dda5cae32dd405a/Code2Collapse/ComfyUI-NukeNodePack"
---

# ComfyUI-NukeMaxNodes

> **Recent changes (2026-12-28).** Viewer Pro does the older Viewer's job too: a `readout` text output, an output channel, a mask tint and probe settings; its defaults still pass the picture through untouched (L7.66). Grain Match has a new switch, `protect_edges` (off by default): it stops outlines and texture of the reference plate from being added to the target as if they were grain (L9.676). [NODE_REFERENCE.md](https://github.com/Code2Collapse/ComfyUI-NukeNodePack/blob/HEAD/NODE_REFERENCE.md) covers all 238 nodes again, and the last inputs without a tooltip (Grid Warp, IDisplace, Edge Defringe, Trimap Generate, Color Key) have one (L10.13). Existing defaults and results are unchanged.
>
> **Recent changes (2026-12-22).** **Chromatic Aberration** can now also match the corner softness of a `reference_plate` (`mtf_match`, `mtf_max_blur`; opt-in, EXPERIMENTAL): it measures the plate's edge blur from the centre to the corners and adds a matching radial blur, and the measured and applied values go into `ca_report`. With `mtf_match` off, the output is byte-identical to the previous release.
