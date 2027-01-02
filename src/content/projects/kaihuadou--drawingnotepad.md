---
repo: "KaiHuaDou/DrawingNotepad"
name: "DrawingNotepad"
description: "A lightweight whiteboard built on WPF InkCanvas"
originalDescription: "一个基于 WPF InkCanvas 的轻白板"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/KaiHuaDou/DrawingNotepad"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["csharp", "drawing", "inkcanvas", "lightboard", "annotation", "seewo", "wpf"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2021-01-21T06:47:20Z"
lastCommitAt: "2027-01-02T10:39:09Z"
lastReleaseAt: "2027-01-02T05:36:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 79
undervaluedScore: 80
maintainers: ["KaiHuaDou"]
openGraphImageUrl: "https://opengraph.githubassets.com/64f1b8bb2b33b8a8c39a0e3948cf91ddd65172e4824070bf8ffe5c398c7e6fd2/KaiHuaDou/DrawingNotepad"
---

# Light Whiteboard / LightBoard

A full-screen whiteboard built on .NET 11 and WPF, for classroom writing and courseware annotation.

- Ready to use instantly
- Designed around classroom needs, validated through real classroom use, and continuously improved based on classroom feedback
- Extreme performance, suitable for low-end devices
- Can replace Seewo Whiteboard / Seewo Light Whiteboard / Hitevision Whiteboard

## Performance

- Test machine (Seewo large display)
  - Production date: around 2013–2015
  - Operating system: Windows 10 22H2
  - CPU: Intel Core i7 6700
  - Memory: 8 GB DDR3
  - GPU: NVIDIA GeForce GT730 (connected via HDMI 1.4)

- Startup time < 0.5s
- Drawing pipeline latency < 16ms
- Erasing pipeline latency < 20ms
- Zoom and pan
  - 3840x2160@30: 29 fps, about 66 ms latency (limited by GPU fill rate)
  - 2560x1440@30: 30 fps, about 34 ms latency
  - 1920x1080@60: 60 fps, about 20 ms latency
  - The application's own latency is negligible; latency mainly comes from GPU fill rate and vertical sync
