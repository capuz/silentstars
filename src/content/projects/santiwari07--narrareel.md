---
repo: "SanTiwari07/NarraReel"
name: "NarraReel"
description: "Turn your script into a Reel or Short: free AI or your cloned voice, exact length, word-synced captions. Runs locally."
readmeQualityOk: true
url: "https://github.com/SanTiwari07/NarraReel"
homepage: "https://santiwari07.github.io/projects/narrareel/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [44, 33]
topics: ["captions", "faceless-video", "fastapi", "ffmpeg", "open-source", "python", "react", "reels", "subtitles", "text-to-speech"]
stars: 6
forks: 3
openIssues: 1
closedIssues: 22
watchers: 0
contributors: 5
recentReleases: 6
createdAt: "2026-10-10T14:56:14Z"
lastCommitAt: "2026-12-27T10:35:26Z"
lastReleaseAt: "2026-12-27T10:02:01Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 74
maintainers: ["SanTiwari07"]
openGraphImageUrl: "https://opengraph.githubassets.com/79a3858fa5cd3b7af72e81056cc9d2edbc5d06de6c5b483331998a9b88d4aff8/SanTiwari07/NarraReel"
discussionCount: 1
---

Free and open source. Runs on your own computer, with no account or subscription.

  New to NarraReel? <a href="https://youtu.be/9aqRHCLlM5k">See the intro video</a>

## Quick start

Paste this into Claude Code, Codex or any assistant that can run commands on your computer:

```text
Install https://github.com/SanTiwari07/NarraReel on this computer.
Follow docs/assistant-setup.md on main. Check my hardware first.
Ask what I want to make, recommend a voice that fits, then ask
where to install it. Set it up, test it and open the editor.
Keep my scripts local unless I choose an online voice.
```

It checks your computer, asks two questions and [does the rest](https://github.com/SanTiwari07/NarraReel/blob/HEAD/docs/assistant-setup.md). Your part takes 1–3 minutes. Downloads take longer.

**pip** needs Python 3.10 or newer and [FFmpeg](https://github.com/SanTiwari07/NarraReel/blob/HEAD/docs/install.md).

```sh
pip install "narrareel[server,offline]"
narrareel serve --open
```

**Docker** runs on 64-bit Intel and AMD computers. Open the link it prints.

```sh
docker run -p 127.0.0.1:8765:8765 -v narrareel-data:/data ghcr.io/santiwari07/narrareel:latest
```
