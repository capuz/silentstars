---
repo: "JFF-WM/jff"
name: "jff"
description: "A hybrid floating-and-tiling Wayland compositor built for daily desktop ergonomics and low-latency gaming."
readmeQualityOk: true
url: "https://github.com/JFF-WM/jff"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 14
forks: 0
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-05T19:30:52Z"
lastCommitAt: "2026-12-31T11:25:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["killown"]
openGraphImageUrl: "https://opengraph.githubassets.com/a67df49a580ad248e45b6da435f57bc760a40e04ff0fb6bcc9c025f6ae707031/JFF-WM/jff"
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
zypper, xbps or apk. If your distro's Rust is too old, it gets a current one from
<https://rustup.rs>. A part your distro has no packages for is left out, and it says
which. Run it again to update, builds are cached.
