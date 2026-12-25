---
repo: "CaptchaKraken/CaptchaKraken"
name: "CaptchaKraken"
description: "CaptchaKraken — self or cloud hosted captcha solver. Monorepo: TypeScript browser driver (npm: captchakraken) + Python engine (PyPI: captchakraken)."
readmeQualityOk: true
url: "https://github.com/CaptchaKraken/CaptchaKraken"
homepage: "https://captchakraken.com"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [63, 35]
stars: 159
forks: 23
openIssues: 3
closedIssues: 10
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2025-12-08T23:02:20Z"
lastCommitAt: "2026-12-25T10:54:23Z"
lastReleaseAt: "2026-11-28T03:44:58Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 45
maintainers: ["JWriter20"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed72f9a7810ca6f20aa987e509a46012549b9ccd97c854e6cddb163ad737b917/CaptchaKraken/CaptchaKraken"
---

Hand it a page: it finds the captcha, reads it with a vision model, and clicks, drags or types through to a token.

## Models

| Model | Size | End to end, 298 kinds × clients | Mobile, 28 | 1,067 real boards |
|---|---|---:|---:|---:|
| [Sunlight V2](https://huggingface.co/CaptchaKraken/SunlightV2-0.8B) (`fetch` skips it for now, [why](https://github.com/CaptchaKraken/CaptchaKraken/blob/HEAD/docs/self-hosting.md#models-and-runtimes)) | 0.8B | 73% | 54% | 58.9% |
| [Twilight V2](https://huggingface.co/CaptchaKraken/TwilightV2-2B) | 2B | 79% | 86% | 72.6% |
| [Midnight V2 Q4](https://huggingface.co/CaptchaKraken/MidnightV2-4B-q4) (default) | 4B | 84% | 79% | 75.1% |
| Abyss ([hosted API](https://github.com/CaptchaKraken/CaptchaKraken/blob/HEAD/docs/hosted-api.md)) | 4B | 88% | 86% | 78.6% |
