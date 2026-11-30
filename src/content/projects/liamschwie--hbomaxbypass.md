---
repo: "liamschwie/HBOMaxBypass"
name: "HBOMaxBypass"
description: "A jailbreak tweak that bypasses the forced upgrade in the HBO Max app on unsupported iOS versions."
readmeQualityOk: true
url: "https://github.com/liamschwie/HBOMaxBypass"
language: "Objective-C"
languages: ["Objective-C"]
languagePcts: [92]
topics: ["ios", "jailbreak", "jailbreak-tweak", "theos"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-27T15:15:10Z"
lastCommitAt: "2026-11-30T19:30:19Z"
lastReleaseAt: "2026-11-30T19:27:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 55
undervaluedScore: 25
maintainers: ["liamschwie"]
openGraphImageUrl: "https://opengraph.githubassets.com/80789a5e2f252d18db7a642a001b0384bc6e00304d3a46a9528e270c415fd0a2/liamschwie/HBOMaxBypass"
---

## How It Works

When HBO Max launches, it fetches feature flags from `discomax.com/labs/api/v1/sessions/feature-flags/decisions`. The response contains a `force-upgrade` flag with a `maxVersion` field — any app version at or below this value is blocked with a "Get the Newest Version" screen.

HBOMaxBypass intercepts this API response and sets `maxVersion` to `0.0.0`, meaning no app version will ever trigger the force upgrade. It also spoofs `UIDevice.systemVersion` to `16.4` in case the app checks the iOS version locally.

## Compatible Versions

HBOMaxBypass has been tested with the last app version that supports iOS 16.2. To find and install a compatible version:

```bash
brew install ipatool ideviceinstaller
ipatool auth login -e <your-apple-id>
ipatool list-versions -b com.wbd.stream
# Find a version that supports your iOS, then:
ipatool download -b com.wbd.stream --external-version-id <VERSION_ID>
ideviceinstaller install com.wbd.stream_*.ipa
```

The tweak should work with any older version of the app that can launch on your iOS version but is blocked by the force upgrade screen.
