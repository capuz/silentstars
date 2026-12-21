---
repo: "Vheissu/liarliar"
name: "liarliar"
description: "Inspect eye, body and voice cues in video, with synchronised frame tracking and GPT-6.3 Astra visual notes."
readmeQualityOk: true
url: "https://github.com/Vheissu/liarliar"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [54, 24]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-14T11:49:29Z"
lastCommitAt: "2026-12-21T11:01:01Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 38
maintainers: ["Vheissu"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ace5015c979d2054d3401102dc536a6f37a4c0932b0a5f6499d8c64a1813ba1/Vheissu/liarliar"
---

# Liar Liar

Paste a YouTube link or upload a video to review speech and movement frame by frame. Open **Tells** to replay a gesture alongside the words spoken at that moment.

## Run locally

Install Node.js 22.12 or newer, npm, [uv](https://docs.astral.sh/uv/), FFmpeg with ffprobe, and Deno for YouTube imports. Use Python 3.11 or 3.12. On macOS with Homebrew, `brew install uv ffmpeg deno` installs the media tools and Python package manager.

The server reads `OPENAI_API_KEY` from the shell or a local `.env` file. Leave it unset to use local measurements and the [sample interview](https://github.com/Vheissu/liarliar/blob/HEAD/sample/README.md) without API calls.

```sh
npm ci
uv sync --locked --python 3.11
npm start
```

Open [Liar Liar](http://127.0.0.1:8765). A new installation starts with a 32-second sample. The first new analysis downloads two MediaPipe models and checks their hashes. The app processes one recording at a time. It accepts recorded videos up to two hours long and file uploads up to 2 GB.

If YouTube requires sign-in, upload a copy you have permission to use. The importer doesn’t read browser cookies.
