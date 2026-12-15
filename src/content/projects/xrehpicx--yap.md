---
repo: "xrehpicx/yap"
name: "yap"
description: "Local ~50ms dictation and bot-free Zoom, Meet & Teams meeting notes for macOS. Native Swift + Core ML on Apple Silicon."
readmeQualityOk: true
url: "https://github.com/xrehpicx/yap"
homepage: "https://yap.raj.how"
language: "Swift"
languages: ["Swift"]
languagePcts: [97]
topics: ["apple-silicon", "dictation", "local-first", "macos", "parakeet", "speech-to-text", "swift", "wispr-flow-alternative", "coreml", "meeting-notes"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-30T18:36:33Z"
lastCommitAt: "2026-12-15T14:58:42Z"
lastReleaseAt: "2026-12-04T13:37:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 72
maintainers: ["xrehpicx"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a6f12543872002706f5e93caa0cdfb987ddfcc53555177de22c2b378ca713e3/xrehpicx/yap"
---

Hold a key, talk, let go. Your words land where you are typing.<br>
  Local ~50 ms dictation, bot-free meeting notes, Ambient timeline, and Voice DNA on Apple Silicon.<br>

- **Free forever. Never paid.** Native Swift, Core ML, and MLX under Apache 2.0. No account, no subscription, no paywalls, no telemetry — now or ever.
- **Local by default.** Dictation and on-device answers work offline after model downloads. Web search stays off until you choose click-only searches or automatic lookups of spoken questions.
- **Sub-millisecond key-up to paste — even with local AI polish.** Persistent KV/SSM prefix caching + exact greedy prompt-lookup speculative decoding (`yap-mlx`) + decoupled pre-key-up speculation push full AI-LLM-formatted dictation to **`0.2 ms` median** on Qwen 3.5 0.8B and **`~16 ms`** on Gemma 4 E2B at key-up (enabled by default, zero quality loss).
