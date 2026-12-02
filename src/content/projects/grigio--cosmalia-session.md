---
repo: "grigio/cosmalia-session"
name: "cosmalia-session"
description: "Cosmalia: a modern minimal Linux desktop in 377Mb of RAM. built on cosmic-comp-traffic and Noctalia. x86-64-v3"
readmeQualityOk: true
url: "https://github.com/grigio/cosmalia-session"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [65, 21]
topics: ["archlinux", "cosmic", "desktop-environment", "linux", "noctalia", "cosmic-comp"]
stars: 44
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-10-28T16:54:27Z"
lastCommitAt: "2026-12-02T09:28:14Z"
lastReleaseAt: "2026-11-08T20:20:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 69
undervaluedScore: 29
maintainers: ["grigio"]
openGraphImageUrl: "https://opengraph.githubassets.com/7358aad2916333a5b3c0397e5b1b53231810ec57468606363d17ccb1626161e6/grigio/cosmalia-session"
---

# Cosmalia. Modern Minimal Linux Desktop under 400Mb Ram

**Cosmalia** is built from these components:

- [cosmic-comp-traffic](https://github.com/grigio/cosmic-comp-traffic) - COSMIC Wayland compositor (traffic-light decorations, blur, animations, 3-finger swipes, in-process Alt+Tab)
- [noctalia](https://github.com/noctalia-dev/noctalia) - Shell: bar, dock, launcher, notifications, lock screen, idle/suspend, MPRIS, polkit agent
- archlinux/cachyos - it could work also on other Linux distros but aren't tested. An equivalent session for artix dinit is avalable at [cosmalia-session-dinit](https://github.com/grigio/cosmalia-session-dinit)

`cosmalia-session` is the opinionated XDG session that starts them together. It appears in any Wayland-capable login manager (like greetd). You can install Cosmalia in archlinux/cachyos or try/install Cosmalia via Live ISO attached in the [releases](https://github.com/grigio/cosmalia-session/releases).

## Try it first: Live ISO

The **CachyOS-based live ISO** boots straight into the Cosmalia desktop. Run it
from a USB stick or in a VM to try the whole session before installing — nothing
is written to disk (the live root filesystem lives in RAM).
