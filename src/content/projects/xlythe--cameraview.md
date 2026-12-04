---
repo: "Xlythe/CameraView"
name: "CameraView"
description: "An Android View that displays the camera"
readmeQualityOk: true
url: "https://github.com/Xlythe/CameraView"
language: "Java"
languages: ["Java"]
languagePcts: [96]
stars: 16
forks: 4
openIssues: 41
closedIssues: 81
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2016-10-09T03:27:10Z"
lastCommitAt: "2026-12-04T19:58:34Z"
lastReleaseAt: "2017-05-18T07:30:12Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "under_pressure"]
healthScore: 88
undervaluedScore: 65
maintainers: ["Xlythe"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb8ce959fb07b607c1d6ad56f1ed067d87265adbb0d2c3dc349efbee718b167b/Xlythe/CameraView"
---

Camera View
====================

CameraView provides a simple wrapper around the Android camera APIs, with backwards compatibility
to API 21, or to API 14 with the core build described below. Rather than directly manipulating the
camera, here you have an Android View that can be placed within your app. This View displays a
preview and has the methods takePicture(), startRecording() and stopRecording(). For simple use
cases, CameraFragment exists as well.
If you inflate a CameraFragment with Views that have the correct ids (eg. @id/capture),
CameraFragment will bind to them to control the CameraView.

Where to Download
-----------------
```groovy
dependencies {
  implementation 'com.xlythe:camera-view:3.0.0'
}
```

A few features use a library only if you add it, and report that they're unsupported without it:
- **Object selection beyond people, and the palm timer:** `com.google.mediapipe:tasks-vision`, with
  Google's `interactive_segmentation.task` or `gesture_recognizer.task` model in your assets.
- **The smile shutter:** `com.google.mlkit:face-detection`.
- **JPEG XL:** the `com.xlythe:camera-view-jxl` add-on, described under JPEG XL below.
