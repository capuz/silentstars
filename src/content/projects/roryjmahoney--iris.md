---
repo: "roryjmahoney/Iris"
name: "Iris"
description: "Iris is an open-source facial authentication system for Linux, designed for Ubuntu, GNOME, and Wayland. It uses infrared recognition with PAM integration for GDM login, screen unlock, sudo, and PolKit prompts. Iris offers an animated interface, encrypted templates, configurable settings, and password fallback. Facial images stay on your device."
readmeQualityOk: true
url: "https://github.com/roryjmahoney/Iris"
homepage: "https://roryjmahoney.github.io/Iris/"
language: "Python"
languages: ["Python"]
languagePcts: [73]
topics: ["biometric-authentication", "face-authentication", "face-recognition", "face-unlock", "facial-recognition", "gdm", "gnome", "gnome-shell-extension", "gtk4", "infrared-camera"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2026-09-18T22:30:36Z"
lastCommitAt: "2026-12-24T10:46:54Z"
lastReleaseAt: "2026-12-24T10:49:00Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 44
maintainers: ["claude", "roryjmahoney"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2d227c3abe231d8c5d2c528c2e3ca98bdfcd660b5e1759996b89e2eadbd7680/roryjmahoney/Iris"
---

# Iris

**Local infrared face authentication for Ubuntu, GNOME, and Wayland.**

Look at your laptop. That is the whole interaction.

[Website](https://roryjmahoney.github.io/Iris/) · [Install](#quick-install) · [Security model](https://github.com/roryjmahoney/Iris/blob/HEAD/docs/SECURITY.md) · [Recovery](https://github.com/roryjmahoney/Iris/blob/HEAD/docs/RECOVERY.md) · [Documentation](https://github.com/roryjmahoney/Iris/blob/HEAD/docs/README.md)

---

Iris connects an infrared camera to Linux authentication through a small PAM
module and a root-owned daemon. It can authenticate GDM login and unlock,
`sudo`, and polkit prompts while keeping password authentication available as
the fallback.

> **Warning**
>
> Face authentication is a convenience factor, not a replacement for a strong
> password or passkey. Iris has no depth sensor, has not been certified against
> ISO/IEC 30107-3, cannot resist coercion, and may be defeated by a sufficiently
> capable physical replica. Keep the exact PAM fallback configuration installed
> by Iris and read the [security model](https://github.com/roryjmahoney/Iris/blob/HEAD/docs/SECURITY.md) before enabling it for
> privilege elevation.
