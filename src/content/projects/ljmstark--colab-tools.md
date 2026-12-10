---
repo: "LJMStark/Colab-Tools"
name: "Colab-Tools"
description: "Colab Tools is an open-source Windows and macOS desktop app for Google Colab. Run MiniMax H3 in ComfyUI, queue GPUs with fallback, save clips to Drive, stop idle runtimes, and connect coding tools to a Colab LLM proxy. Built on google-colab-cli."
readmeQualityOk: true
url: "https://github.com/LJMStark/Colab-Tools"
homepage: "https://colab.tools/en/"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["claude-code", "google-colab", "gpu", "macos", "golang", "comfyui", "video-generation", "windows", "wsl2", "ai-video"]
stars: 60
forks: 3
openIssues: 6
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-25T06:27:44Z"
lastCommitAt: "2026-12-07T16:14:41Z"
lastReleaseAt: "2026-11-25T17:12:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 33
maintainers: ["LJMStark"]
openGraphImageUrl: "https://opengraph.githubassets.com/39ae20d0fe110092e9958474f9435524f2c2a7e6375184edf0f8e6f548f344d3/LJMStark/Colab-Tools"
discussionCount: 2
promoted: true
postedAt: "2026-12-08T18:12:18.259Z"
---

# Colab Tools

**Colab Tools is a free, MIT-licensed Google Colab desktop app for Windows 11 x64 (WSL 2 with Ubuntu 24.04) and macOS 14+ (Apple silicon and Intel).** Built on the official `google-colab-cli` (0.8.x), it runs MiniMax H3 and H3 Flash workflows in ComfyUI with one-click setup, queues eligible GPUs with automatic fallback, backs up outputs to Google Drive, and shuts down idle runtimes to save Compute Units. LLM proxy mode connects models running on Colab to local coding tools.

In the author's *Swordfall over Qinglan* production run, rendering 18 H3 clips used about **17 Compute Units (CU)**. Leaving the GPU idle overnight used about **54 additional CU**. Actual consumption varies by GPU model, workflow, and runtime duration. See the [Compute Units case study](https://github.com/LJMStark/Colab-Tools/blob/HEAD/docs/compute-units-benchmark.md).
