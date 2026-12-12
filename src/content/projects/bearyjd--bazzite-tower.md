---
repo: "bearyjd/bazzite-tower"
name: "bazzite-tower"
description: "Personal Bazzite bootc desktop image (KDE + NVIDIA) hardware-tuned for a Meteor Lake ThinkPad: VFIO/QEMU/libvirt + Docker CE, Cockpit web management, dev tooling, audio/power/storage fixes, and a CI smoke/boot-test gate that blocks broken images."
readmeQualityOk: true
url: "https://github.com/bearyjd/bazzite-tower"
homepage: "https://github.com/users/bearyjd/packages/container/package/bazzite-tower"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [73, 24]
topics: ["atomic-desktop", "bazzite", "bootc", "container-image", "fedora", "immutable-os", "kde", "kvm", "libvirt", "nvidia"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 14
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-17T17:27:19Z"
lastCommitAt: "2026-12-12T18:51:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 61
maintainers: ["bearyjd"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1241680572/d1969737-3c69-4e6b-bc5e-31298f6baf03"
---

A custom [bootc](https://github.com/bootc-dev/bootc) image derived from `ghcr.io/ublue-os/bazzite-nvidia-open`, tailored for an NVIDIA RTX-equipped desktop/laptop workstation that doubles as a virtualization host and developer machine. `:snitchwatch-system` is refreshed daily by `.github/workflows/base-refresh.yml`; `:latest` switches to the profile without OpenSnitch or Snitchwatch on the owner’s reviewed dispatch with `publish_latest=true`, `:stable` stays frozen on the legacy profile, and `:latest-kernel` is retired (`build.yml` only verifies pull requests); images are signed with cosign and published to `ghcr.io/bearyjd/bazzite-tower`.

See the [changelog](https://github.com/bearyjd/bazzite-tower/blob/HEAD/CHANGELOG.md) for published image checkpoints and pending changes.
