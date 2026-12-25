---
repo: "megaviewtech/openavm"
name: "openavm"
description: "Car AVM(around view monitor) and car RVC(rear view camera)"
readmeQualityOk: true
url: "https://github.com/megaviewtech/openavm"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-10-28T04:28:21Z"
lastCommitAt: "2026-12-25T10:58:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 55
undervaluedScore: 39
maintainers: ["megaviewtech"]
openGraphImageUrl: "https://opengraph.githubassets.com/298be441eaa66f2416c0d352c02f3f2019e40dcc63dd73fc735789e9cab9f628/megaviewtech/openavm"
---

🚘 Car AVM / RVC

**Car Around View Monitor (AVM)** and **Rear View Camera (RVC)** system for automotive applications.  
It combines **C/C++**, **Java**, **OpenGL ES**, and **OpenCV** to implement real-time surround view rendering on **Android / Linux** platforms.

---

## 🧩 Project Overview

This project provides a complete car surround view and rear view camera solution:
- 🧠 Real-time image stitching from multiple fisheye cameras  
- 🕹️ 3D visualization with OpenGL ES rendering  
- 🚗 Support for vehicle model and dynamic perspective control  
- ⚡ DMA-BUF / EGLImage for zero-copy GPU rendering  
- 🤖 Compatible with AI modules for object detection or lane assist  
- 📱 Runs on Android and embedded Linux systems (e.g., Allwinner / Raspberry Pi)

---

## 📦 Environment Requirements

| Component | Version / Requirement |
|------------|------------------------|
| OS | Android / Linux |
| Language | Java + C/C++ (JNI) |
| OpenGL ES | 2.0 or higher |
| OpenCV | 3.4.5 or higher |
| NDK | r21 or later |
| Build System | CMake / ndk-build |

---

## ⚙️ Build & Run

### 🧰 1. Clone Repository

git clone https://github.com/megaviewtech/openavm.git
cd car_avm_rvc
