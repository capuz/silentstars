---
repo: "objectionary/lints"
name: "lints"
description: "A collection of style checkers for XMIR: they don't predict runtime errors, but prevent compilation mistakes"
readmeQualityOk: true
url: "https://github.com/objectionary/lints"
homepage: "https://www.objectionary.com/lints/"
language: "Java"
languages: ["Java", "XSLT"]
languagePcts: [56, 43]
topics: ["java", "linter", "style-checker"]
stars: 14
forks: 43
openIssues: 4
closedIssues: 706
watchers: 2
contributors: 40
recentReleases: 0
createdAt: "2024-11-17T10:22:41Z"
lastCommitAt: "2026-12-27T07:45:24Z"
lastReleaseAt: "2024-12-01T05:56:31Z"
status: "thriving"
tags: ["needs_contributors", "fork_magnet"]
healthScore: 99
undervaluedScore: 85
maintainers: ["yegor256", "renovate[bot]", "sherenkov"]
openGraphImageUrl: "https://opengraph.githubassets.com/aaa5ceb2a687a37b3f9d56715f1c0fbdcb2946997b51817008b1e010da5c87a2/objectionary/lints"
---

# Collection of Checkers for EO Programs

This Java package is a collection of "lints" (aka "checkers") for
[XMIR] (an intermediate representation of a
[EO] object). This is primarily about best practices and readiness
of code for successful compilation and execution, not about code
formatting. A few lints also enforce naming conventions, since
consistent naming is considered a best practice here too.
The [full list of lints][lints-list], each with an explanation
and examples, is published on every release.

We use this package as a dependency in the
[EO-to-Java compiler][EO]:

```xml
<dependency>
  <groupId>org.eolang</groupId>
  <artifactId>lints</artifactId>
  <version>0.11.1</version>
</dependency>
```

You can also use it in order to validate the validity
of [XMIR] documents your software may generate:
