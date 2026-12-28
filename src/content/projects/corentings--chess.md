---
repo: "CorentinGS/chess"
name: "chess"
description: "Go (Golang) chess library: move generation with bitboards, PGN/FEN, UCI/Stockfish, opening books, image generation. Well-tested & fast."
readmeQualityOk: true
url: "https://github.com/CorentinGS/chess"
homepage: "https://pkg.go.dev/github.com/corentings/chess/v2"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["chess", "bitboard", "board-game", "chess-ai", "chess-engine", "chess-library", "fen", "game", "go", "go-library"]
stars: 115
forks: 27
openIssues: 3
closedIssues: 42
watchers: 3
contributors: 39
recentReleases: 0
createdAt: "2024-12-12T15:01:53Z"
lastCommitAt: "2026-12-28T12:12:43Z"
lastReleaseAt: "2025-09-18T09:05:44Z"
status: "thriving"
tags: []
healthScore: 84
undervaluedScore: 39
maintainers: ["CorentinGS", "tiagoGottardo", "Paradoxicaly"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/902434624/a137ae6c-29ab-402c-9a3b-1ff4935c922e"
---

# Chess Library

## Introduction

**chess** is a set of go packages which provide common chess utilities such as move generation, turn management,
checkmate detection, PGN encoding, UCI interoperability, image generation, opening book exploration, and others. It is
well tested and optimized for performance.

## Recent Updates

**Comprehensive Move Validation**: All move methods now properly validate moves according to chess rules, returning
descriptive errors for invalid moves. This ensures consistent game correctness across all move APIs.

**Performance Options**: Added unsafe variants for high-performance scenarios:

- `UnsafeMove()` - ~1.5x faster than `Move()`
- `UnsafePushNotationMove()` - ~1.1x faster than `PushNotationMove()`

**API Consistency**: Refactored move methods for clear validation behavior and consistent performance options across all
move APIs.

## Why I Forked

I forked the original   package for several reasons:
