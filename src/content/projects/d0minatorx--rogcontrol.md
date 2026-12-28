---
repo: "D0minatorX/rogcontrol"
name: "rogcontrol"
description: "Asus control panel for ASUS ROG laptops: an Armoury Crate alternative for fans, CPU, NVIDIA GPU, battery, and keyboard lighting on linux."
readmeQualityOk: true
url: "https://github.com/D0minatorX/rogcontrol"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["armoury-crate", "asus-rog", "bazzite", "cachyos", "hardware-control", "laptop", "linux", "qt", "cpu", "fans"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-08-18T18:29:24Z"
lastCommitAt: "2026-12-28T07:57:33Z"
lastReleaseAt: "2026-08-31T18:34:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 60
maintainers: ["D0minatorX", "mazillka", "5ham5h33r"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a8cab45595cbaca1533f3ea3e10ceacc82a4ad96fa0d9df29cfd9b1b3db2748/D0minatorX/rogcontrol"
---

# ROG Control

ROG Control is a Linux control panel for ASUS ROG laptops and an Armoury Crate alternative. It manages fans, CPU settings, NVIDIA GPU controls, battery charging, keyboard lighting, and performance profiles through a Qt desktop app, tray icon, and background services.

> **Tested only on an ASUS ROG Strix G16 (G614PR) on Arch/CachyOS with GNOME on Wayland.** Installation paths for CachyOS and Bazzite are documented below, but hardware behavior has not been verified on other ROG models or on Bazzite.
>
> **NVIDIA GPU only.** GPU controls go through `nvidia-smi`/`nvidia-settings`, so Intel and AMD GPUs are not supported. CPU support depends on the vendor: on AMD, power limits and the Curve Optimizer go through `ryzenadj`; on Intel, PL1/PL2, turbo boost, the energy preference and the clock ceiling and floor work where the model's firmware exposes them (no undervolt, no temperature target — neither has an Intel equivalent). A CPU with none of those firmware nodes gets a notice on the CPU page instead of a control that would only fail.

| | |
|---|---|
|  |  |
|  |  |
|  |  |
