---
repo: "mattt/AnySpeechRecognizer"
name: "AnySpeechRecognizer"
description: "A Swift package that implements Apple's modern Speech API with a choice of recognition engine."
readmeQualityOk: true
url: "https://github.com/mattt/AnySpeechRecognizer"
language: "Swift"
languages: ["Swift", "Python"]
languagePcts: [70, 30]
stars: 40
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 1
createdAt: "2026-10-15T18:30:59Z"
lastCommitAt: "2026-12-08T13:45:24Z"
lastReleaseAt: "2026-10-28T19:01:12Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 31
maintainers: ["mattt", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b80c4027531717331e26f96f36f97ebc8826bda4b94c6e0d78db54d270197294/mattt/AnySpeechRecognizer"
---

# AnySpeechRecognizer

AnySpeechRecognizer is a Swift package that implements Apple's modern Speech API
with a choice of recognition engine.
Code written for `SpeechAnalyzer`, `SpeechTranscriber`, `DictationTranscriber`,
`SpeechDetector`, and `AssetInventory` builds against this package
when you change the import statement:

```diff
- import Speech
+ import AnySpeechRecognizer
```

The default backend is Apple's Speech framework.
The package also has its own runtime for NVIDIA's
[Parakeet TDT](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) models on Core ML,
with file and live input, volatile results, and word timing.
To use it, pass a model instead of a locale when you create the transcriber:

```diff
  let transcriber = SpeechTranscriber(
-     locale: locale,
+     model: ParakeetSpeechModel(variant: .v3),
      transcriptionOptions: [],
      reportingOptions: [.volatileResults],
      attributeOptions: [.audioTimeRange]
  )
```
