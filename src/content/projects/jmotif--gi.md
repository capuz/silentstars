---
repo: "jMotif/GI"
name: "GI"
description: "Sequitur and RePair grammar induction algorithms implementation"
readmeQualityOk: true
url: "https://github.com/jMotif/GI"
language: "Java"
languages: ["Java", "R"]
languagePcts: [77, 22]
topics: ["sequitur", "repair", "sequitur-rules", "grammar", "sax", "grammar-induction-algorithms", "compression"]
stars: 29
forks: 9
openIssues: 2
closedIssues: 5
watchers: 4
contributors: 5
recentReleases: 2
createdAt: "2015-06-13T17:55:31Z"
lastCommitAt: "2026-12-04T19:56:29Z"
lastReleaseAt: "2026-12-04T07:54:37Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 77
undervaluedScore: 47
maintainers: ["seninp", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/851893cce8b608b7ff03da92aa3955c6b1c83f52a064d6af0384e24c057d2fb6/jMotif/GI"
---

# GI — Sequitur and RePair grammar induction for time series

A Java library that implements two grammar induction algorithms, Sequitur [1] (online) and RePair [2] (offline), for pattern mining in SAX-discretized time series. Both produce the same rule data structures, which [GrammarViz](https://github.com/GrammarViz2/grammarviz2_src) uses to find variable-length motifs and anomalies. It is released under [GPL v2.0](https://github.com/jMotif/GI/blob/HEAD/LICENSE.txt).

**Also in:** Java ([SAX](https://github.com/jMotif/SAX)) · R ([jmotif](https://cran.r-project.org/package=jmotif)) · Python ([saxpy](https://pypi.org/project/saxpy/)) — related: [SAX-VSM](https://github.com/jMotif/sax-vsm_classic), [GrammarViz](https://github.com/GrammarViz2/grammarviz2_src), [conformance tests](https://github.com/jMotif/jmotif-conformance)

## Install

From Maven Central (also on [GitHub Packages](https://github.com/jMotif/GI/packages)):

```xml
<dependency>
  <groupId>net.seninp</groupId>
  <artifactId>jmotif-gi</artifactId>
  <version>2.1.1</version>
</dependency>
```

Gradle: `implementation("net.seninp:jmotif-gi:2.1.1")`

Requires Java 21 or newer. jmotif-gi 2.1.1 depends on jmotif-sax 2.0.3.
