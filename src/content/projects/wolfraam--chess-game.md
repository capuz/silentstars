---
repo: "wolfraam/chess-game"
name: "chess-game"
description: "A java chess library for generating legal chess moves, determining check / mate / draw, determining the chess opening. Supports SAN, FAN, LAN, UCI and PGN."
readmeQualityOk: true
url: "https://github.com/wolfraam/chess-game"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["chess", "chess-game", "chess-library", "chessboard", "fen", "java", "pgn", "chess-opening-classification", "chess-openings", "uci"]
stars: 13
forks: 6
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2022-10-22T10:59:08Z"
lastCommitAt: "2026-12-12T21:30:00Z"
lastReleaseAt: "2024-10-15T18:02:07Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 43
maintainers: ["wolfraam"]
openGraphImageUrl: "https://opengraph.githubassets.com/b4a48cc45e86a071d625e3c682ed3494219849949fa250ee5d650f174117c6e4/wolfraam/chess-game"
discussionCount: 0
---

chess-game - A Chess Java Library
===
chess-game is a java chess library which can
- generate the legal chess moves of a position 
- determine check / mate / stalemate / draw, and the result when a side runs out of time
- read and write positions in FEN notation, compose positions from pieces and check that they are legal
- flip the colours of a game
- generate the moves of a game in SAN, FAN, LAN and UCI notation in different languages, with move numbers
- parse moves in SAN, FAN, LAN and UCI notation in different languages
- determine the chess opening of a game or a position, transpositions included
- import and export games in PGN notation, with dates, time controls and clock times

## Code Quality

## Gradle
```
repositories {
    mavenCentral()
}

dependencies {
    implementation("io.github.wolfraam:chessgame:3.0")
}
```

## Maven
```
<dependency>
  <groupId>io.github.wolfraam</groupId>
  <artifactId>chessgame</artifactId>
  <version>3.0</version>
</dependency>
```

## Versions
| Version | JRE          |
|---------|--------------|
| 1.x     | 8 or higher  |
| 2.x     | 21 or higher |
| 3.x     | 21 or higher |
