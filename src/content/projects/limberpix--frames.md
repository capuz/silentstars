---
repo: "Limberpix/frames"
name: "frames"
description: "Limberpix Frames: agent skills for Claude Code and Codex that find and fix what an image model's pixel-art sprite sheet loses between frames, and check sprite motion before anyone sees it."
readmeQualityOk: true
url: "https://github.com/Limberpix/frames"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["animation", "claude-code", "claude-skills", "gamedev", "pixel-art", "python", "sprite-animation", "sprite-sheet", "codex"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-23T20:27:59Z"
lastCommitAt: "2026-12-17T10:21:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 44
maintainers: ["therwn"]
openGraphImageUrl: "https://opengraph.githubassets.com/29d8aca734bdfca5eee0a5639dc6681b821de6e06d94b3b1bfe28b0f57dc49d2/Limberpix/frames"
---

Agent skills for pixel-art animation, for Claude Code and Codex.<br>

---

## ✦ How it works

An image model draws a 10-frame idle and does not hold the character: the mouth is gone in frames 2 and 9, an eye
in another. Limberpix Frames finds those losses and draws them back from the frames that kept them.

## ⚡ Quick start

```sh
python -m pip install -r requirements.txt

# 1. what must stay: the face's marks come kept; confirm them on out/idle_features.png
python skills/pixel-anim-check/fix_sheet.py sheet.png --ref drawing.png \
    --features --eye "#495d89" --out out --name idle

# 2. prepare, repair and check: a fixed strip, a before-and-after picture, a GIF to play
python skills/pixel-anim-check/fix_sheet.py sheet.png --ref drawing.png \
    --keep out/idle_features.json --fps 8 --out out --name idle
```

> **Tip**
>
> Play the GIF before using the strip. The check names what is missing; whoever plays the loop judges the motion.

Ready to run on two generated sheets: [examples/generated](https://github.com/Limberpix/frames/blob/HEAD/examples/README.md#a-sheet-an-image-model-drew).
