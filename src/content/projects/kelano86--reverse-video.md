---
repo: "kelano86/reverse-video"
name: "reverse-video"
description: "Take any video apart and see exactly how it's made: script, pacing, cuts, captions, animation, colour, music and sound effects. A free Claude Code skill that runs locally, no API keys."
readmeQualityOk: true
url: "https://github.com/kelano86/reverse-video"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["claude-code", "claude-skills", "content-creation", "reverse-engineering", "video-analysis", "video-editing", "whisper", "yt-dlp"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-09T09:55:55Z"
lastCommitAt: "2026-12-01T12:01:24Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 71
undervaluedScore: 16
maintainers: ["kelano86"]
openGraphImageUrl: "https://opengraph.githubassets.com/016c8f79d8477ffeebae8f20c827f773e73ad280c424cf6cd740ce86dd8d2cc9/kelano86/reverse-video"
---

# reverse-video

A Claude Code skill that takes any video apart and tells you exactly how it's made: the script, the
hook, the pacing, every cut, the camera moves, the captions, the animation timing, the colour, the
music and the sound effects. Then it writes you a plan to make videos that work the same way.

Give it a link:

```
reverse https://www.youtube.com/shorts/<id>
```

It measures what numbers can settle, looks at the frames for the rest, and listens to the audio with
two open models. **It's free: everything runs on your computer, no accounts, no API keys.**

## See an example

[**A full teardown of a reel that got 506k views**](https://github.com/kelano86/reverse-video/blob/HEAD/examples/baptisteodonovan-5-repos/teardown.md), run on my own
video so it could be checked against the project that made it. Every cut, caption, layout and sound, measured and
explained, with the formula and a plan to rebuild it ([style.json](https://github.com/kelano86/reverse-video/blob/HEAD/examples/baptisteodonovan-5-repos/style.json)).
