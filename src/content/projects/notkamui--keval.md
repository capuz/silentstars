---
repo: "notKamui/Keval"
name: "Keval"
description: "A Kotlin mini library for math expression string evaluation"
readmeQualityOk: true
url: "https://github.com/notKamui/Keval"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["kotlin", "library", "string-eval", "string-manipulation", "math", "mathematical-expressions", "abstract-syntax-tree", "java-library", "kotlin-library"]
stars: 150
forks: 16
openIssues: 0
closedIssues: 19
watchers: 2
contributors: 9
recentReleases: 0
createdAt: "2021-01-28T17:25:00Z"
lastCommitAt: "2026-12-28T07:55:35Z"
lastReleaseAt: "2023-02-11T16:24:22Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 82
undervaluedScore: 35
maintainers: ["notKamui"]
openGraphImageUrl: "https://opengraph.githubassets.com/d73bdf839632129b246ff28ac6ab922f201c4a54cf877a300381ce57727144bf/notKamui/Keval"
discussionCount: 1
---

# Keval

***A Kotlin Multiplatform mini library for string evaluation***

(You may need to watch out using it:
having to evaluate a string into a number is more often than not a code smell)

## Import

You can import Keval directly with the jar files, or using your favorite dependency manager with the Maven Central
repository:

Maven

```XML
<dependencies>
  <dependency>
    <groupId>com.notkamui.libs</groupId>
    <artifactId>keval</artifactId>
        <version>2.2.0</version>
  </dependency>
</dependencies>
```

Gradle (here with KotlinDSL)

```Kotlin
repositories {
  mavenCentral()
}

dependencies {
  implementation("com.notkamui.libs:keval:2.2.0")
}
```

(In case you're using it with another language than Kotlin -- i.e. Java --, make sure you include kotlin stdlib too)

## Usage

Keval can evaluate a mathematical expression as a `String` into a `Double` value. It is customizable in the sense that
one can add new binary and unary operators, functions and constants.

The base settings of Keval already include sensible defaults for the most common mathematical operations.

Keval has support for all classic binary operators:
