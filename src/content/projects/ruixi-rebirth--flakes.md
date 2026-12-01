---
repo: "Ruixi-rebirth/flakes"
name: "flakes"
description: "My presonal NixOS config, etc."
readmeQualityOk: true
url: "https://github.com/Ruixi-rebirth/flakes"
language: "Nix"
languages: ["Nix"]
languagePcts: [88]
stars: 98
forks: 6
openIssues: 2
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2023-09-24T12:12:13Z"
lastCommitAt: "2026-12-01T09:04:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 41
maintainers: ["Ruixi-rebirth"]
openGraphImageUrl: "https://opengraph.githubassets.com/a18da195f2a3f0b4f61397aef5cf6597828f863733a8b511bb745f83e33c8ada/Ruixi-rebirth/flakes"
---

#### 💡 Installation Suggestions

- **Host Selection**:
  - `minimal`: **Highly recommended for initial installation.** It contains only the base system, making the process fast and stable. If you are installing NixOS (not WSL), please choose this first.
  - `yu`: Based on **WSL** (Windows Subsystem for Linux).
  - `k-on`: A regular **NixOS** full configuration (includes desktop environment, etc.).
  - `oci`: Tailored for **Oracle Cloud (OCI) Always-Free ARM** (`aarch64-linux`), infected from Ubuntu 24.04 Minimal via `nixos-anywhere`.
- **Hardware Requirements**:
  - Recommended RAM: **> 8GB**.
  - **Reason**: In the NixOS Live environment, operations occur in RAM and Nix downloads many dependencies. Insufficient memory often leads to "No space left on device" errors.
  - **Suggestion**: If your RAM is limited, install the `minimal` configuration first. Once the system is successfully installed and booted, you can then switch to your final configuration (e.g., `k-on`) by running `just rebuild-switch`.

---

#### 📽️ Installation Demo

https://github.com/user-attachments/assets/6aff86cd-eccd-46e0-b4fc-df42fd79e85e

---

step0: Enter the nixos livecd environment
