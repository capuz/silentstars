---
repo: "smx-smx/ASMTool"
name: "ASMTool"
description: "Firmware dumper and various utilities for ASMedia USB Controllers and related firmware"
readmeQualityOk: true
url: "https://github.com/smx-smx/ASMTool"
language: "C#"
languages: ["C#", "CMake"]
languagePcts: [64, 28]
topics: ["asmedia", "usb", "usb-controller", "firmware", "firmware-tools", "linux", "security"]
stars: 111
forks: 18
openIssues: 2
closedIssues: 11
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2019-06-09T18:04:34Z"
lastCommitAt: "2026-12-17T22:55:52Z"
lastReleaseAt: "2024-07-27T11:48:40Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 37
maintainers: ["smx-smx"]
openGraphImageUrl: "https://opengraph.githubassets.com/440a51525b81e745e2a7a46bd8aac81fecfd03ace584f2cb2783d39eba8db6f2/smx-smx/ASMTool"
discussionCount: 6
---

# ASMTool
Firmware dumper and various utilities for PCI based ASMedia USB Controllers

It looks like all ICs in the ASM1x4x, ASM2x4x and ASM3x4x family use the same interface and share the same registers, but i only tested this with the ASM2142 Controller that i have in my system.

# Why?
I'm having issues with my ASM2142 controller (lockup with USB 3.1 and large transfers), and i couldn't find a way to dump the current firmware.

The firmware updater can internally read the firmware, but it doesn't offer a way to save it.

# How to use
## Linux
Requires the .NET 8 SDK, a C compiler, and `libpci` development files (`libpci-dev` on Debian/Ubuntu, `pciutils-devel` on Fedora, `sys-apps/pciutils` on Gentoo).

Build with CMake (recommended):
```sh
cmake -B build
cmake --build build
```
The resulting `AsmTool` binary and `libAsmIoLinux.so` will be placed in `build/AsmTool/net8.0/`.

Alternatively, build the native library manually and place it next to the `AsmTool` executable (built with `dotnet build AsmTool/AsmTool.csproj`):
```sh
gcc -shared -fPIC -o libAsmIoLinux.so AsmTool/Linux/AsmIOLinux.c -lpci
```
