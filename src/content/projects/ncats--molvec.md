---
repo: "ncats/molvec"
name: "molvec"
description: "A feeble attempt at molecular recognition (in the literal sense)"
readmeQualityOk: true
url: "https://github.com/ncats/molvec"
homepage: "https://molvec.ncats.io"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["ncats-dpi-ifx"]
stars: 69
forks: 27
openIssues: 10
closedIssues: 7
watchers: 19
contributors: 8
recentReleases: 0
createdAt: "2019-10-24T22:21:34Z"
lastCommitAt: "2026-12-10T15:51:32Z"
lastReleaseAt: "2020-10-14T01:57:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 59
undervaluedScore: 30
maintainers: ["ChemMitch"]
openGraphImageUrl: "https://opengraph.githubassets.com/e32fd724cbaee8dff134d5d8452e981f6998679ce80986302df7d2780bd06c6f/ncats/molvec"
---

# MolVec
NCATS (chemical) ocr engine that can vectorize
chemical images into Chemical objects preserving the 2D layout as much as 
possible. The code is still very raw in terms of utility. Check
out [https://molvec.ncats.io](https://molvec.ncats.io) for a
demonstration of MolVec. 

## Molvec is on Maven Central

The easiest way to start using Molvec is to include it as a dependency in your build tool of choice.
For Maven:

```
<dependency>
  <groupId>gov.nih.ncats</groupId>
  <artifactId>molvec</artifactId>
  <version>0.9.8</version>
</dependency>
``` 
   
## Example Usage: convert image into mol file format
```java
    File image = ...
    String mol = Molvec.ocr(image);
```
