---
repo: "rezaularif/Cloudy"
name: "Cloudy"
description: "Only 700kb - A lightweight, open-source macOS menu bar app for monitoring Cloudflare Workers. Track requests, usage limits, CPU time, errors, builds, deployments, and estimated costs with read-only API access."
readmeQualityOk: true
url: "https://github.com/rezaularif/Cloudy"
language: "HTML"
languages: ["HTML", "Objective-C"]
languagePcts: [63, 30]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-12-28T12:52:00Z"
lastCommitAt: "2026-12-29T08:07:08Z"
lastReleaseAt: "2026-12-29T08:07:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 28
maintainers: ["rezaularif"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1515127558/fc7b1679-564f-4160-8e8e-fa7d97c24295"
---

# Cloudy — Cloudflare Workers Monitor for macOS

A read-only Cloudflare Workers monitor for the macOS menu bar. Cloudy runs on Apple silicon with macOS 15 or later. The Blood executable owns the app state, views, GraphQL queries, analytics parsing, and plan calculations. A native Objective-C bridge connects it to AppKit, URLSession, and Keychain.

[Download Cloudy for Apple silicon](https://github.com/rezaularif/Cloudy/releases/latest/download/Cloudy.dmg) · [Release notes](https://github.com/rezaularif/Cloudy/releases/latest)

[View the full tour of Workers metrics, deployments and Settings](https://github.com/rezaularif/Cloudy/blob/HEAD/Design/Social/Cloudy-Feature-Tour@2x.jpg)

## Start

Open the disk image, drag **Cloudy** into **Applications**, then launch it from there. The cloud icon in the menu bar opens the popover. Cloudy has no Dock icon. During initial setup, choose **Preview with sample data** to explore both plans offline. Preview is always labeled and never fills in for a failed request.
