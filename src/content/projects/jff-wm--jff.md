---
repo: "JFF-WM/jff"
name: "jff"
description: "A hybrid floating-and-tiling Wayland compositor built for daily desktop ergonomics and low-latency gaming."
readmeQualityOk: true
url: "https://github.com/JFF-WM/jff"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 13
forks: 0
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-05T19:30:52Z"
lastCommitAt: "2026-12-24T10:45:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 47
maintainers: ["killown"]
openGraphImageUrl: "https://opengraph.githubassets.com/edd878623b386f67b07131c8bc6a1854ff38d64b26b5183e6d56c07978de59b6/JFF-WM/jff"
---

# jff

      A hybrid floating-and-tiling Wayland compositor built so you can actually
      enjoy your desktop and play games instead of spending all your time on
      setup and config.

<https://github.com/user-attachments/assets/30af95f7-ad35-4bdc-ad52-a0ea2c519913>

## Install

One command installs jff, [jfshell](https://github.com/JFF-WM/jfshell) (the shell),
jff-settings, the screen-sharing portal and a starter config:

    curl -fsSL https://raw.githubusercontent.com/JFF-WM/jff/main/install.sh | sh

Run it as your normal user, not with `sudo`. It installs to `~/.local` and only
asks for your password to copy the session entry to `/usr/share/wayland-sessions`
and to install the portal. If any build dependency is missing (including the Rust
toolchain), it installs it with your distro's package manager: pacman, apt, dnf,
zypper, xbps or apk. Run it again to update, builds are cached.

When it finishes, log out and pick **jff** in your login manager, or run `jff`
from a TTY. If `~/.local/bin` is not in your `PATH`, it tells you.
