---
repo: "ukr8b3g-cmyk/Anima_Regional_Canvas"
name: "Anima_Regional_Canvas"
description: "ComfyUI-Anima_Regional_Canvas-Node"
readmeQualityOk: true
url: "https://github.com/ukr8b3g-cmyk/Anima_Regional_Canvas"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [78, 22]
stars: 37
forks: 6
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-06-21T10:47:58Z"
lastCommitAt: "2026-12-29T13:39:38Z"
lastReleaseAt: "2026-12-29T13:41:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 24
maintainers: ["ukr8b3g-cmyk"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d6523d7c000da5f1b76eead156ca60c3f8da810eafc82d3706f694a6d8ee4a3/ukr8b3g-cmyk/Anima_Regional_Canvas"
---

# Anima Regional Canvas
[日本語はこちら](#日本語)

**Current version 2.0.5**

### Keep unreadable mask data on save

If a saved mask contains unreadable JSON, the canvas now keeps the original data when you save the workflow again. This applies to both the standard and Inpaint nodes. Use Load Canvas to replace the mask with a valid PNG, or Clear to start over. Missing pixels cannot be reconstructed from damaged data.

### Undo after changing the Inpaint image

After you change the input image, Undo restores the earlier mask on the new image, even if its dimensions changed. This also works when you use Clear to reload a different image with the same filename. You can still undo a manual resize.

### Restoring saved masks in 2.0.3

Reopening a workflow preserves the painted mask and its saved dimensions, including 300 × 150 canvases. Only a blank legacy canvas at the old default size migrates to 1024 × 1024. Saving and reopening a cleared canvas keeps it blank.
