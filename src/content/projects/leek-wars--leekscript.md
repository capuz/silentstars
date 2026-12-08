---
repo: "leek-wars/leekscript"
name: "leekscript"
description: "The LeekScript language, the language of Leek Wars"
readmeQualityOk: true
url: "https://github.com/leek-wars/leekscript"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["java", "compiler", "language", "game"]
stars: 32
forks: 12
openIssues: 1
closedIssues: 12
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2019-03-03T21:41:56Z"
lastCommitAt: "2026-12-08T13:44:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 62
maintainers: ["5pilow"]
openGraphImageUrl: "https://opengraph.githubassets.com/97a4af82c9ae9b2684fedafe737b9c0f21d13cca7d98d2230b1bf283ae51b2cf/leek-wars/leekscript"
---

# LeekScript

The programming language of [Leek Wars](https://leekwars.com), compiled to Java bytecode. It is
used by [leek-wars-generator](https://github.com/leek-wars/leek-wars-generator), the fight
engine, to run the players' AIs.

The language itself is documented in the game: [encyclopedia](https://leekwars.com/encyclopedia)
and in-game help of the editor.

## Versions of the language

Each AI picks its version with a pragma on its own line, `// @version:4` for example. Versions 1
to 4 are available to everyone, 4 being the default; version 5 is in development. The
`master` branch of this repository is what the Leek Wars servers run.

## Requirements

- Java 25 (a JDK: the compiler uses `javac`)
- Gradle 9.x, or the wrapper `./gradlew`

## Build

```
./gradlew jar
```

## Run LeekScript from the command line

```
java -jar leekscript.jar my_ai.leek      # run a file (includes are read from its folder)
java -jar leekscript.jar "return 1 + 2"  # run a snippet
java -jar leekscript.jar                 # interactive console, one line at a time
```

Operations are counted as in a fight. The exit code is 1 when compilation or execution fails.

## Tests

```
./gradlew test
```
