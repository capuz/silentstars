---
repo: "homebridge-plugins/homebridge-homepod-radio"
name: "homebridge-homepod-radio"
description: "Homebridge plugin that provides the ability to stream audio to a HomePod."
readmeQualityOk: true
url: "https://github.com/homebridge-plugins/homebridge-homepod-radio"
homepage: "https://www.npmjs.com/package/@homebridge-plugins/homebridge-homepod-radio"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [55, 33]
stars: 70
forks: 5
openIssues: 2
closedIssues: 71
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2022-01-05T09:04:37Z"
lastCommitAt: "2026-12-09T17:06:05Z"
lastReleaseAt: "2025-04-05T23:37:50Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 53
maintainers: ["justjam2013", "dependabot[bot]", "PJWilkinson"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2899351ad454e0eef6c4051631f8c05c9a2938d7a6d7e92efec5d64f4964909/homebridge-plugins/homebridge-homepod-radio"
---

# HomePod Radio

### HomePod Radio is a Homebridge plugin for streaming radio urls and audio files to a Homepod (Mini or OG) or an Apple TV.

## 

## Streaming radio to HomePod

The main idea is to stream audio to the HomePod or Apple TV using the `pyatv` AirPlay library.

- Automatically stops streaming when HomePod is used by another app
- Sometimes audio streaming stops, so plugin automatically restarts it

> **Note**
>
> As the plugin is streaming via AirPlay, it should work with any AirPlay enabled speakers. YMMV.

## Requirements
- NodeJS (>=8.9.3) with NPM (>=6.4.1)
- pyatv (>=0.13) which require python (>= 3.8)

For the HomePod you can specify a device MAC address or a HomeKit device name. Using a HomeKit device name makes the configuration easier to read, but keep in mind that if you ever change the HomeKit device name, this will not propagate backwards to the plugin, so you will need to manually update it here.

## Usage Example:

### Multiple radio accessories support

> **Important**
>
> Each radio speaker must be added to Home app separately with Homebridge pin pairing

Config example:
