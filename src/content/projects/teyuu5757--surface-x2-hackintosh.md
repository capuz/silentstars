---
repo: "teyuu5757/Surface-X2-Hackintosh"
name: "Surface-X2-Hackintosh"
description: "Native macOS on Snapdragon X2 Microsoft Surface devices. Pure EL2: XNU itself runs at EL2, with no hypervisor below. Native EL2 route: XNU runs directly on EL2, not in a virtual machine."
originalDescription: "Native macOS on Snapdragon X2 Microsoft Surface devices. Pure EL2: XNU itself runs at EL2, with no hypervisor below. 原生 EL2 路线，XNU 直接运行在 EL2 上，不是虚拟机。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/teyuu5757/Surface-X2-Hackintosh"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [56, 21]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-23T09:07:01Z"
lastCommitAt: "2027-01-02T10:38:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 46
maintainers: ["teyuu5757"]
openGraphImageUrl: "https://opengraph.githubassets.com/ffdaace9915690c0d34b10065d14a7c4be9f4d8b67c1da01d7908e1abb17333a/teyuu5757/Surface-X2-Hackintosh"
---

Run macOS natively on Microsoft Surface devices with Snapdragon X2.<br>

---

macOS runs directly on the Surface, not in a virtual machine. The machine boots from its own UEFI into the XNU kernel that Apple open-sourced. The hardware is driven by our drivers, and the display is drawn by the GPU.

It can now boot from the built-in drive to the desktop, coexisting with Windows. The screen, touch, auto-rotation, sound, camera, Wi-Fi, Bluetooth, USB, Thunderbolt drives, NPU, hardware video encoding and decoding, battery, and fan all work. An ordinary USB-C dock can drive one external display. Sleep is still being tested, the lid has not been tested, and Thunderbolt docks do not work yet.

| | |
| --- | --- |
| **Test machine** | Surface Pro 13-inch 12th Edition (SKU 2076) · Snapdragon X2 Elite, Adreno X2-85, 16 GB |
| **macOS** | 27.3 (26C60) |
| **Current version** | `27.3-1.1.15`, confirmed on Surface |

> **Warning**
>
> This project is still in development and has only been run on one test machine. Do not install it on a computer you depend on, and do not try it on other models.
