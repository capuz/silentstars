---
repo: "danopdev/VideoStab"
name: "VideoStab"
description: "Video stabilisation with OpenCV (android)"
readmeQualityOk: true
url: "https://github.com/danopdev/VideoStab"
language: "Java"
languages: ["Java"]
languagePcts: [95]
topics: ["kotlin-android", "opencv", "video", "video-stabilization"]
stars: 20
forks: 3
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-07-01T13:47:16Z"
lastCommitAt: "2026-12-22T10:36:42Z"
lastReleaseAt: "2023-02-17T09:34:30Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 69
undervaluedScore: 25
maintainers: ["danopdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3e67cba0ffd7f679a2ee703a5b4f8758f1ac9692438de0fa0fa5fd5848f3b21/danopdev/VideoStab"
---

# VideoStab

A simple video stabilisation for Android, based on:
* https://learnopencv.com/video-stabilization-using-point-feature-matching-in-opencv/
* https://github.com/spmallick/learnopencv/tree/master/VideoStabilization

The app targets Android 16 (API 36) and supports Android 9 and newer. On
Android 10 and newer, saved videos are published to `Movies/VideoStab` using
MediaStore without broad storage access. Android 9 requests storage permission
when saving.

## Build a release APK

Run `./build-release.sh` from the repository directory. It builds the release
variant using the Gradle wrapper; the APK is written to
`app/build/outputs/apk/release/`. Additional Gradle options can be passed to
the script, for example `./build-release.sh --offline`. The script detects the
standard Android SDK locations on Linux and macOS. For a custom SDK location,
set `ANDROID_HOME` before running it.

# How it works

## Analyse step

It estimates the transformation between consecutive frames and composes these
into a camera path relative to the first frame. The Still algorithm also uses
this adjacent-frame path.
