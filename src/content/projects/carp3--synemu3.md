---
repo: "carp3/synemu3"
name: "synemu3"
description: "Ford Sync 3 Emulator"
readmeQualityOk: true
url: "https://github.com/carp3/synemu3"
language: "Python"
languages: ["Python", "C"]
languagePcts: [50, 28]
stars: 14
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-12-08T23:42:39Z"
lastCommitAt: "2026-12-29T13:52:45Z"
lastReleaseAt: "2026-12-15T23:58:35Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 57
maintainers: ["carp3", "trololooolooolo", "ImAleeexx"]
openGraphImageUrl: "https://opengraph.githubassets.com/8971e03141b54f699ae6b701141615e5b2fc824da9c21440416bdcf8fe170c38/carp3/synemu3"
---

# synemu3

synemu3 runs the original software of a Ford SYNC 3 head unit on your computer, on macOS, Linux and Windows. It
emulates the unit's board (TI OMAP5432) in QEMU, draws its screen with your GPU, and stands in for the car around
it: ignition, doors, gear and speed, parking sensors and the reverse camera, faceplate buttons, GPS and the unit's
configuration (AsBuilt). You use it from your browser.

synemu3 contains no Ford software. You supply the official SYNC 3 update package; the installer builds the unit's
disk and boot images from it on your computer and never changes the package itself.

> synemu3 is an independent hobby and research project. It is not affiliated with or endorsed by Ford Motor
> Company. Ford and SYNC are trademarks of Ford Motor Company.

## Supported firmware

Europe with navigation. The unit has the 8" display (800 × 480, as in the Ford Fiesta) unless you choose another *Screen* on the
Features page:
