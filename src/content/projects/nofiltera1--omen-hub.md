---
repo: "NoFilterA1/omen-hub"
name: "omen-hub"
description: "OMEN Hub - GPU/fan/RGB control for OMEN GAMING 17"
readmeQualityOk: true
url: "https://github.com/NoFilterA1/omen-hub"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["fancontrol", "hp-laptop", "keyboard-lighting", "laptop", "linux-app", "omen-gaming-hub", "omengaminghub"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-26T23:46:30Z"
lastCommitAt: "2026-12-14T09:39:12Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 20
maintainers: ["NoFilterA1"]
openGraphImageUrl: "https://opengraph.githubassets.com/62fb529caa0946d1c4ba5e10e7dfb90b4b26cb5a9dbcbf3ad59006a79665af6c/NoFilterA1/omen-hub"
---

A modern, lightweight GUI replacement for HP OMEN Gaming Hub on Linux.<br>
  Control GPU modes, fan curves, RGB lighting, and monitor system thermals.

---

---

## ✨ Features

- 🎮 **GPU Switching** — Integrated ↔ Hybrid mode without reboot (via `supergfxctl`)
- 🌡️ **Real-time Sensors** — CPU/GPU temps, fan RPM, live sparklines (CPU/GPU/RAM)
- 🎛️ **Fan Curves** — Balanced/Silent/Performance presets, live editing
- ⌨️ **Keyboard RGB** — Per-key backlight preview with mode-specific colors
- 🌙 **Dark/Light Theme** — Live switching, accent color customization
- 🌍 **Multilingual** — English, Dutch, Русский
- 📦 **Minimal** — PyQt6, no external daemons required

---

## 🚀 Installation

### Arch / AUR (recommended)
```bash
yay -S omen-hub
```

**Post-install (recommended):**
```bash
# For GPU switching + fans:
sudo pacman -S supergfxctl omenctl-git polkit
sudo systemctl enable --now omenctl

# For fan reading:
sudo usermod -aG wheel $USER  # then log out and back in
```

### Manual

**Dependencies:**
- `python` ≥ 3.10
- `python-pyqt6` ≥ 6.0
- `python-tomlkit`
- `supergfxctl` (required for GPU mode switching)
- `omenctl-git` (optional; for fan RPM readings and control daemon)
