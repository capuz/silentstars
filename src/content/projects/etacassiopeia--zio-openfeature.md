---
repo: "EtaCassiopeia/zio-openfeature"
name: "zio-openfeature"
description: "A ZIO-native wrapper around the OpenFeature Java SDK"
readmeQualityOk: true
url: "https://github.com/EtaCassiopeia/zio-openfeature"
homepage: "https://etacassiopeia.github.io/zio-openfeature/"
language: "Scala"
languages: ["Scala"]
languagePcts: [76]
stars: 12
forks: 2
openIssues: 26
closedIssues: 538
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-11T19:42:25Z"
lastCommitAt: "2026-12-29T16:50:48Z"
lastReleaseAt: "2026-02-27T20:34:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 98
undervaluedScore: 72
maintainers: ["EtaCassiopeia"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbe886e7e1336b4a4a0cf86ee7a069ec431b794f204e9a3d0a1c07c965109f08/EtaCassiopeia/zio-openfeature"
fundingLinks: ["GITHUB:https://github.com/EtaCassiopeia"]
---

# ZIO OpenFeature

Type-safe feature flags for ZIO, on top of the [OpenFeature](https://openfeature.dev) Java SDK. Use any OpenFeature
provider (LaunchDarkly, flagd, Flagsmith, Flipt, OFREP, Optimizely, …) and read flags as ZIO effects with typed
errors, layered targeting context, ZIO hooks, transactions and provider events as a stream.

```scala
libraryDependencies ++= Seq(
  "io.github.etacassiopeia" %% "zio-openfeature-core"    % "<version>",
  "io.github.etacassiopeia" %% "zio-openfeature-extras"  % "<version>", // EnvVarProvider, below
  "io.github.etacassiopeia" %% "zio-openfeature-testkit" % "<version>" % Test
)
```
