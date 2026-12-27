---
repo: "Yujonpradhananga/Qt6-Cava-plugin"
name: "Qt6-Cava-plugin"
description: "A Qt6/QML plugin for audio visualization using CAVA and PipeWire."
readmeQualityOk: true
url: "https://github.com/Yujonpradhananga/Qt6-Cava-plugin"
language: "C"
languages: ["C", "C++"]
languagePcts: [57, 30]
stars: 7
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-27T12:36:41Z"
lastCommitAt: "2026-12-27T15:42:12Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 39
maintainers: ["Yujonpradhananga"]
openGraphImageUrl: "https://opengraph.githubassets.com/64d89ab8ec455df68d6f9f1053e92745b7218e95e19d65b717585ec007c5cf3d/Yujonpradhananga/Qt6-Cava-plugin"
---

# Demo

https://github.com/user-attachments/assets/bb3a5e49-5c8b-4e9b-ae4b-3fda1b8279ba

# CavaMonitor

This plugin provides real-time audio spectrum analysis for use in Quickshell or other QML applications.

## Dependencies

### Runtime Dependencies
- Qt6 (Core, Qml)
- PipeWire
- FFTW3
- Cava library

### Build Dependencies
- CMake >= 3.20
- C++20 compatible compiler
- Qt6 development files
- PipeWire development files
- FFTW3 development files
- Cava library with headers

## Installation

### FOR NIXOS:

```bash
nix build && cp -rL result/lib/qt6/qml/CavaMonitor ~/.local/lib/qt6/qml/
```

### Build and Install Cava Library

Since the standard `cava` package only includes the binary in most distros, you need to build the library from source:

```bash
# Clone cava
git clone https://github.com/karlstav/cava.git
cd cava

# Build just the core library
gcc -shared -fPIC -o libcava.so cavacore.c -lm -lfftw3 -I.

# Install
sudo cp libcava.so /usr/local/lib/
sudo mkdir -p /usr/local/include/cava
sudo cp cavacore.h /usr/local/include/cava/
sudo ldconfig
```

### 3. Build CavaMonitor Plugin
clone this repo and:
