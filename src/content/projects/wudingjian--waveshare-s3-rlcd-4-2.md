---
repo: "wudingjian/waveshare-s3-rlcd-4.2"
name: "waveshare-s3-rlcd-4.2"
description: "Desktop AI voice assistant (Pomodoro timer / notes / weather) Waveshare ESP32-S3 (waveshare-s3-rlcd-4.2)"
originalDescription: "会说话的桌面 AI 助手（番茄钟/备忘录/天气）微雪 ESP32-S3  （waveshare-s3-rlcd-4.2）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wudingjian/waveshare-s3-rlcd-4.2"
homepage: "https://github.com/waveshareteam/ESP32-S3-RLCD-4.2"
language: "C"
languages: ["C", "C++"]
languagePcts: [70, 28]
stars: 26
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-03-28T16:13:05Z"
lastCommitAt: "2026-12-27T15:30:07Z"
lastReleaseAt: "2026-12-27T13:31:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 28
maintainers: ["wudingjian"]
openGraphImageUrl: "https://opengraph.githubassets.com/74db91fa0e68336bee243c1a7bc967ceff916c8762cd6f71e234304af1893cce/wudingjian/waveshare-s3-rlcd-4.2"
---

# Talking Desktop AI Assistant (Pomodoro / Notes / Weather) Waveshare ESP32-S3 (waveshare-s3-rlcd-4.2)

This project is the complete firmware source for the Waveshare ESP32-S3-RLCD-4.2 development board. It extends [ZhouhaoJiang/xiaozhi-esp32](https://github.com/ZhouhaoJiang/xiaozhi-esp32) and integrates an AI voice assistant, QWeather (和风天气) weather, to-do/notes, a Pomodoro timer with white noise, temperature/humidity/RTC, and battery management. The UI is redesigned for the 400×300 1-bit reflective RLCD, using a clean layout with a white background, black text, no cards, and monochrome icons.

- Reference video demo: [Bilibili video BV1PsfhBCEqA](https://www.bilibili.com/video/BV1PsfhBCEqA)

## Features

### Display and Pages

The device has three pages. Press the **USER key once** to cycle through them in this order:

`Main screen → Standalone weather board → Pomodoro → Main screen`
