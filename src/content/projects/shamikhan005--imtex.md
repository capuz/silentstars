---
repo: "shamikhan005/ImTeX"
name: "ImTeX"
description: "converts images containing mathematical equations, tables, and other structured content into LaTeX code."
readmeQualityOk: true
url: "https://github.com/shamikhan005/ImTeX"
homepage: "https://imtex.vercel.app"
language: "TypeScript"
languages: ["TypeScript", "CSS"]
languagePcts: [67, 20]
stars: 12
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-03-18T08:27:18Z"
lastCommitAt: "2026-12-05T12:25:40Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 43
maintainers: ["shamikhan005"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a0f726eb0f3e7859b953df6388d39ae1f80e1f0d49711ce7bc1301b38020586/shamikhan005/ImTeX"
---

# ImTeX — Image to LaTeX

ImTeX turns an image of equations, tables, or notes into editable LaTeX. The workspace displays the source image alongside syntax-highlighted LaTeX you can copy or download as a `.tex` file.

## How it works

Each conversion runs within one request to the Next.js API.

1. **Upload the image.** The browser sends the image and a document type hint to `POST /api/convert` as multipart form data. The server passes the image bytes directly to Groq. ImTeX accepts PNG, JPEG, and WebP files up to 14 MiB, subject to the hosting platform's upload limit.
2. **Read the document structure.** Qwen checks the positions of handwritten marks and reads each matrix and its label together before returning Markdown. If the model flags ambiguous symbols, the workspace shows its notes beside the result. ImTeX analyzes the transcription alongside the user's hint to identify equations, tables, lists, and résumé layouts.
3. **Generate LaTeX.** ImTeX copies transcribed math directly into equation-only documents and renders supported standalone pipe tables locally. Groq formats mixed layouts, with placeholders that preserve the original math.
