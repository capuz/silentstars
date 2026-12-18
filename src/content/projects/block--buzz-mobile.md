---
repo: "block/buzz-mobile"
name: "buzz-mobile"
description: "The Buzz mobile app for iOS and Android"
readmeQualityOk: true
url: "https://github.com/block/buzz-mobile"
language: "Dart"
languages: ["Dart"]
languagePcts: [91]
stars: 17
forks: 27
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 58
recentReleases: 0
createdAt: "2026-11-17T16:51:48Z"
lastCommitAt: "2026-12-18T01:15:16Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 84
undervaluedScore: 52
maintainers: ["brow", "wesbillman", "klopez4212"]
openGraphImageUrl: "https://opengraph.githubassets.com/af3f822fee4a439289c4767469f81605eea49ef600434b4a103697bbfb3e4ea6/block/buzz-mobile"
---

# Buzz Mobile

Flutter mobile client for Buzz.

See [VISION_MOBILE.md](https://github.com/block/buzz-mobile/blob/HEAD/VISION_MOBILE.md) for intended behavior and
architecture.

## Builderlab builds

Three build-time settings, passed with Flutter's `--dart-define` (shell
environment variables alone are not read), choose the build's single
Builderlab. Set all three or none:

```bash
flutter run \
  --dart-define=BUZZ_DISTRIBUTION=public \
  --dart-define=BUZZ_BUILDERLAB_URL=https://app.builderlab.xyz \
  --dart-define=BUZZ_BUILDERLAB_RELAYS=communities.buzz.xyz
```
