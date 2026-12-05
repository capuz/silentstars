---
repo: "chengenzhao/fxcity"
name: "fxcity"
description: "JavaFX, FXGL, AtlantaFX extension project. Providing useful tools based on our game-dev experiences."
readmeQualityOk: true
url: "https://github.com/chengenzhao/fxcity"
language: "Java"
languages: ["Java", "CSS"]
languagePcts: [64, 36]
stars: 66
forks: 6
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-09-03T08:06:26Z"
lastCommitAt: "2026-12-05T12:24:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 42
maintainers: ["chengenzhao"]
openGraphImageUrl: "https://opengraph.githubassets.com/baf8f98b3a0128639b3d448107fbca3926bb887946b3427bb6b43a1f40bd83ad/chengenzhao/fxcity"
---

# FX City

JavaFX, FXGL, AtlantaFX extension project. Providing useful tools based on our game-dev experiences.  

# Requirement

* JDK 26+

## Maven
If you are using Maven, add the following dependency to the dependencies section of your project descriptor to access the FX City API:
```xml
<dependency>
    <groupId>io.github.chengenzhao</groupId>
    <artifactId>fxcity</artifactId>
    <version>8.7.2</version>
</dependency>
```

## Gradle
```groovy
dependencies {
 compile 'io.github.chengenzhao:fxcity:8.7.2'
}
```

# Porgram Runtime
Javafx is a native dependency so standard JRE(Java runtime) won't work. We need to expand the runtime.
Here is the expanded runtime and Github Action provides download for it.  
https://github.com/chengenzhao/fxgl-runtime
