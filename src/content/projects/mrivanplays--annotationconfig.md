---
repo: "MrIvanPlays/AnnotationConfig"
name: "AnnotationConfig"
description: "A reflection-based Java object-to-configuration mapping library with extensible serialization and format-specific resolution."
readmeQualityOk: true
url: "https://github.com/MrIvanPlays/AnnotationConfig"
language: "Java"
languages: ["Java"]
languagePcts: [99]
topics: ["annotations", "json", "toml", "yaml"]
stars: 24
forks: 2
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2020-06-25T18:45:58Z"
lastCommitAt: "2026-12-27T18:26:53Z"
lastReleaseAt: "2026-12-27T18:16:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 100
undervaluedScore: 69
maintainers: ["MrIvanPlays", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba2bf82a9dab65372fcf8c55f109675f57772a3add1e3fa4e68294fd858f5475/MrIvanPlays/AnnotationConfig"
---

# AnnotationConfig

## What

AnnotationConfig is a "reflection-based Java object-to-configuration mapping library with extensible
serialization and format-specific resolution", or in simpler terms a library that "cooks"

```java
@Comment("Hello")
public class MyCoolConfig {

  private String custom = "My name is Ivan";

  @Comment("Configurable messages")
  private MessagesMap messages =
      new MessagesMap(
          "I usually get up at 7 o'clock",
          "And brush my teeth",
          "Then I have breakfast and go to school by bus.");

  record MessagesMap(String first, String second, String third) {
  }
}

```

and generates the following config (YAML):

```yaml
# Hello

custom: "My name is Ivan"

# Configurable messages
messages:
  first: "I usually get up at 7 o'clock"
  second: "And brush my teeth"
  third: "Then I have breakfast and go to school by bus."
```
