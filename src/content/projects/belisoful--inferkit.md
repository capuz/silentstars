---
repo: "belisoful/InferKit"
name: "InferKit"
description: "🔥🤖 An easy and advanced Apple inference toolkit - swappable backends (CoreML, MLX, Remote, Foundation Models), 119+ common on-device models.  ObjC & Swift"
readmeQualityOk: true
url: "https://github.com/belisoful/InferKit"
language: "Swift"
languages: ["Swift", "Objective-C"]
languagePcts: [66, 24]
topics: ["coreml", "ios", "llm", "macos", "mlx", "objective-c", "on-device-ai", "stable-diffusion", "swift", "tvos"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-11T09:13:06Z"
lastCommitAt: "2026-12-17T09:03:43Z"
lastReleaseAt: "2026-09-16T03:49:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 47
maintainers: ["belisoful"]
openGraphImageUrl: "https://opengraph.githubassets.com/276ba7c781f60eecf9a1f0e3ac00f287fbd7a271c9cacbed1e4fbd3fabfefb5b/belisoful/InferKit"
---

# InferKit

A small, cross-platform (macOS / iOS / tvOS) inference toolkit for Objective-C, usable from Swift.

One protocol — `NFKInferenceBackend` — covers every engine, so the same request and result types drive
a Core ML model, an OpenAI-compatible or Anthropic endpoint (hosted, or a local runner such as Ollama),
Apple's on-device Foundation Models, or an MLX model.
There is no host-framework dependency, so any Metal or Apple app can use it.

```objc
id<NFKInferenceBackend> backend = [NFKRemoteBackend backendWithEndpointURL:endpoint];
NFKInferenceRequest *request =
    [NFKInferenceRequest requestWithInputs:@{ NFKInputPrompt: @"Explain diffraction in one sentence." }];
NSString *answer = [backend runInferenceForRequest:request error:&error].text;
```

Swapping engines means swapping the first line. Inference is synchronous and multi-second, so run it
off the main thread — or submit it as a job for progress and cancellation:

```objc
NFKInferenceJob *job = NFKInferenceSubmit(backend, request, NULL);
job.completionHandler = ^(NFKInferenceJob *done) { NSLog(@"%@", done.result.text); };
```
