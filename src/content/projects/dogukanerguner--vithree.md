---
repo: "dogukanerguner/vithree"
name: "vithree"
description: "Write three.js, get a film. Code-driven, frame-accurate 3D video — cartoons, motion graphics, promos — rendered from WebGL to mp4 with sound."
readmeQualityOk: true
url: "https://github.com/dogukanerguner/vithree"
homepage: "https://dogukanerguner.github.io/vithree/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["animation", "cartoon", "creative-coding", "ffmpeg", "motion-graphics", "programmatic-video", "threejs", "video", "webgl", "3d"]
stars: 14
forks: 0
openIssues: 1
closedIssues: 7
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-23T11:30:10Z"
lastCommitAt: "2026-12-26T20:45:05Z"
lastReleaseAt: "2026-12-23T15:14:45Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 55
maintainers: ["dogukanerguner"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1508561618/c98dd810-ef70-4160-aab9-fc94798505c6"
discussionCount: 1
---

Code-driven, frame-accurate 3D video — cartoons, motion graphics, promos — rendered straight from WebGL to mp4, with sound.

---

Tools like Remotion and Hyperframes showed that **video can be code**. vithree applies that idea to real-time 3D:
your composition is a three.js scene, so anything three.js can draw — shaders, PBR materials, instancing,
GPU particles, skeletal animation, post-processing — can become a video.

```bash
git clone https://github.com/dogukanerguner/vithree && cd vithree
npm install
npm run dev                    # studio: scrub the timeline, play with audio
npm run render little-bot      # → out/little-bot.mp4  (1920×1080, 60 fps, with sound)
```

Requirements: Node 20+, `ffmpeg` on your PATH, and Chrome or Chromium installed (set `CHROME_PATH` if it lives somewhere unusual; on Windows, Edge is used when there is no Chrome). Linux, macOS and Windows are tested in CI: [Windows setup](https://github.com/dogukanerguner/vithree/blob/HEAD/docs/getting-started.md#windows).
