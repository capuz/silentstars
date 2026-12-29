---
repo: "pr0h0/OpenManga"
name: "OpenManga"
description: "Self-hosted studio that turns a story into a consistent AI-illustrated comic, webtoon or narrated video. Bring your own provider key, local TTS, deterministic lettering and exports."
readmeQualityOk: true
url: "https://github.com/pr0h0/OpenManga"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai-art", "bun", "byok", "comics", "docker", "generative-ai", "hono", "image-generation", "kokoro", "manga"]
stars: 37
forks: 11
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-09-16T17:21:22Z"
lastCommitAt: "2026-12-29T12:00:59Z"
lastReleaseAt: "2026-09-24T21:15:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 20
maintainers: ["pr0h0", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1373408252/2a3960ce-26b8-4880-aa70-159a29cb5b8f"
---

narrated video.</strong></p>

A self-hosted production tool for consistent AI-generated manhwa, manga, webtoons and illustrated recaps. It is not "story → giant prompt → comic.png": the story becomes structured state (cast, world, chapters, scenes, pages, panel specs), canonical references pin identity, panels are generated cheaply and versioned, and lettering, layout, narration and exports are deterministic.

- **Your own provider keys** (BYOK) own text reasoning (analysis, planning, prompt prep, narration) and raster
  generation — pick a provider and model per run; see [AI providers](#ai-providers-bring-your-own-key).
- **Kokoro-82M (local)** owns speech synthesis ($0 external API), or use a cloud voice provider. Narration recorded elsewhere can be imported instead: local Whisper matches the recording to the narration and cuts it into each segment's take.
- The application owns everything else.
- **No telemetry, no analytics, no phone-home.** Outbound requests go only to the AI providers you configure,
  plus a one-time model download from HuggingFace for local TTS on first boot, and, if you set up YouTube stats,
  Google's APIs for the channels you connect yourself.
