---
repo: "erodola/nodmod"
name: "nodmod"
description: "Python library to read, edit, and write tracker modules (MOD, XM, S3M)."
readmeQualityOk: true
url: "https://github.com/erodola/nodmod"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 9
forks: 1
openIssues: 4
closedIssues: 13
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2024-05-31T17:42:19Z"
lastCommitAt: "2026-12-07T12:37:02Z"
lastReleaseAt: "2026-12-07T12:32:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 52
maintainers: ["erodola"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e236b049046d6d88487b4a79d606dd995df40c81ab3382fec72dcffa57e4d2c/erodola/nodmod"
---

# NodMOD

NodMOD is a Python library for reading, editing, and writing tracker modules.

It currently focuses on three classic formats:

- MOD
- XM
- S3M

The project is built around direct programmatic editing. You load or create a song, manipulate patterns, notes, samples, instruments, and effects in Python, then save the result back to disk.

## What It Does

- Load MOD, XM, and S3M files
- Save edited or newly created MOD, XM, and S3M files
- Create, duplicate, resize, clear, and reorder patterns
- Edit notes, effects, rows, channels, samples, and XM instruments
- Import WAV audio into MOD samples or XM instrument samples
- Export human-readable ASCII dumps for inspection
- Render modules to WAV through external tools when available
- Validate/sanitize MOD sample-loop metadata before strict saves

## Installation

From PyPI (recommended):

```bash
uv add nodmod
```

or:

```bash
pip install nodmod
```

Verify with:

```bash
source .venv/bin/activate  # macOS/Linux
# OR
.venv\Scripts\activate     # Windows

python -c "import nodmod; print('nodmod installed successfully!')"
```

For development from source:
