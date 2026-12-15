---
repo: "giuseppe99barchetta/Google-Photos-Uploader"
name: "Google-Photos-Uploader"
description: "This project allows you to monitor a folder and automatically upload photos to Google Photos without consuming storage space, using a lightweight Docker container."
readmeQualityOk: true
url: "https://github.com/giuseppe99barchetta/Google-Photos-Uploader"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 84
forks: 11
openIssues: 0
closedIssues: 7
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2025-06-12T07:56:05Z"
lastCommitAt: "2026-12-15T17:05:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 49
maintainers: ["giuseppe99barchetta", "kaustubhakalucifer", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4296c01aa3d6004a638c8633cef56eb63d7cc014c4001eaefe4d47370d124524/giuseppe99barchetta/Google-Photos-Uploader"
---

# Google Photos Uploader

Monitor a folder and upload photos and videos to Google Photos using
[GPMC](https://github.com/xob0t/gpmc) without consuming storage space. Supports local folders and host-mounted SMB/NAS shares, with Docker images for AMD64 and ARM64.

GPMC uses a reverse-engineered mobile API. Storage accounting and authentication
are controlled by Google and may change; verify the results in your own account.

## File handling

- **Originals are kept by default**, including after failed or unconfirmed uploads.
- These file extensions are uploaded, case-insensitively:
  - images: JPG, JPEG, PNG, HEIC, AVIF, WEBP, GIF, TIF, TIFF, BMP, ICO and DNG;
  - videos: MP4, MOV, AVI, MKV, M4V, 3GP, 3G2, ASF, DIVX, M2T, M2TS, MMV, MOD, MPG,
    MTS, TOD and WMV.
