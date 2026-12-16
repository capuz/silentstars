---
repo: "ilyasturki/universe"
name: "universe"
description: "A Linux game launcher you drive with a controller. Steam, GOG, Epic, itch.io and emulators in one library, styled like a PS5 or a Switch 2."
readmeQualityOk: true
url: "https://github.com/ilyasturki/universe"
homepage: "https://universe.ilyasturki.com"
language: "Rust"
languages: ["Rust", "Python", "QML"]
languagePcts: [38, 31, 26]
topics: ["emulation", "game-launcher", "gamepad", "gamescope", "gog", "linux", "proton", "qt6", "rust", "steam-deck"]
stars: 20
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-12T21:45:01Z"
lastCommitAt: "2026-12-16T01:54:51Z"
lastReleaseAt: "2026-10-18T22:07:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 43
maintainers: ["ilyasturki", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e5ae741e1312e7e9d6531bc6fa3bdf74244168bed1dc7e22733276ed1485731/ilyasturki/universe"
discussionCount: 0
---

> **Warning**
>
> Early days (0.0.x). I use it every day, but expect rough edges. [Issues](https://github.com/ilyasturki/universe/issues) are welcome.

## Install

x86_64 Linux with a systemd user session.

```sh
# Arch (AUR). Add -bin to both names for the prebuilt build, -git to follow main.
paru -S universe universe-desktop

# Fedora 44 and newer (COPR)
sudo dnf copr enable ilyasturki/universe
sudo dnf install universe universe-desktop

# SteamOS, Bazzite and others: under ~/.local, with Python 3.11 to 3.15
curl -fsSL https://github.com/ilyasturki/universe/releases/latest/download/install.sh | sh

# From a checkout, with cargo
./install.sh
```

On Nix, import the flake's `nixosModules.default` for the system and `homeModules.default` for the apps, each with `programs.universe.enable = true`.

On GNOME, run `universe setup` once after the Arch or Fedora package. Then open **Universe Big Screen**, and a short setup finds your games.

More: [every way to install](https://universe.ilyasturki.com/docs/getting-started/install/), [updating and uninstalling](https://universe.ilyasturki.com/docs/getting-started/update-uninstall/).
