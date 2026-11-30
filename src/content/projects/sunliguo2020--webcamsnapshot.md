---
repo: "sunliguo2020/webcamSnapshot"
name: "webcamSnapshot"
description: "Webcam snapshots (capture a frame from Hikvision/Dahua via rstp or ONVIF)"
originalDescription: "网络摄像头截图（海康大华通过rstp协议或者onvif截个图）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/sunliguo2020/webcamSnapshot"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2022-06-06T02:06:05Z"
lastCommitAt: "2026-11-30T14:11:29Z"
lastReleaseAt: "2023-11-10T13:28:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 57
maintainers: ["sunliguo2020"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae45142dfbd6d74fd4ad8c39ac5c5b804c4a0a1a00780018ee0ecb3e60464934/sunliguo2020/webcamSnapshot"
---

# webcamSnapshot

Batch snapshot tool for network cameras. It reads device information from a CSV file and captures frames in batches, helping you quickly verify cameras against the actual monitored scenes.

## Supported devices

- Hikvision cameras
- Hikvision NVRs (batch snapshots by channel)
- Dahua cameras
- Network cameras supporting the ONVIF protocol
- USB cameras connected to a computer

## Features

- Select and preview a camera CSV file
- Batch capture a specified channel range on Hikvision NVRs
- Customize the snapshot save directory
- Configure watermark text, font, font size, color, outline, and position
- Pause or resume during batch snapshots
- View run logs in the interface
- View task results and open the snapshot directory
- Access CSV operations, the snapshot directory, watermark settings, and log cleanup from the menu bar
- The bottom status bar shows the number of successful, failed, and remaining batch snapshots
