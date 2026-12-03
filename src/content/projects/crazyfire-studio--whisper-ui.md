---
repo: "crazyfire-studio/whisper-ui"
name: "whisper-ui"
description: "Streamlit UI for OpenAI Whisper speech-to-text"
readmeQualityOk: true
url: "https://github.com/crazyfire-studio/whisper-ui"
language: "Python"
languages: ["Python"]
languagePcts: [89]
stars: 7
forks: 2
openIssues: 25
closedIssues: 18
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-06T02:28:59Z"
lastCommitAt: "2026-12-03T02:54:34Z"
lastReleaseAt: "2026-03-18T03:29:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 58
maintainers: ["fdff87554", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d374593efab1618e4b00c237a716008e32d223fbfa6eccc425b7b48d756fbd33/crazyfire-studio/whisper-ui"
---

# Whisper-UI

Speech-to-text system using [faster-whisper](https://github.com/SYSTRAN/faster-whisper)
(large-v3, int8_float16 on GPU) with speaker diarization via
[pyannote-audio](https://github.com/pyannote/pyannote-audio),
a [FastAPI](https://fastapi.tiangolo.com/) + [htmx](https://htmx.org/) + [Alpine.js](https://alpinejs.dev/) web interface,
and Docker deployment (NVIDIA GPU / CPU / AMD ROCm).

> **Note:** The UI is in Traditional Chinese (繁體中文).

## Features

- Upload audio/video files for transcription
- Transcribe directly from a URL: YouTube videos and playlists, X (Twitter)
  posts, and Google Drive files are downloaded by the worker
- Batch upload with automatic filtering of unsupported files
- Speaker diarization with pyannote speaker-diarization-community-1 (optional)
- Optional LLM text correction via Ollama (a Gemma model, per-job toggle)
- Real-time progress tracking via Redis
- Export to SRT, VTT, TXT, JSON, DOCX
- Batch download of results as ZIP
- Docker Compose deployment with NVIDIA GPU, CPU, and AMD ROCm profiles

**Supported formats:** `.mp3`, `.wav`, `.m4a`, `.flac`, `.ogg`, `.wma`, `.aac`, `.opus`, `.mp4`, `.webm`, `.mkv`
