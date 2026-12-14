---
repo: "OTAKUWeBer/ChessPilot"
name: "ChessPilot"
description: "Play chess automatically with ChessPilot. Reads the board on your screen and plays the move: Stockfish for the best move, or Maia for human-like play at your chosen rating. Free, open source, runs locally on Windows, macOS, Linux and Android."
readmeQualityOk: true
url: "https://github.com/OTAKUWeBer/ChessPilot"
language: "Rust"
languages: ["Rust"]
languagePcts: [64]
topics: ["chess", "chess-bot", "stockfish", "chess-autoplay", "android", "chess-analysis", "chess-automation", "desktop-app", "linux", "mobile-app"]
stars: 41
forks: 13
openIssues: 0
closedIssues: 12
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-02-26T06:42:40Z"
lastCommitAt: "2026-12-14T09:40:18Z"
lastReleaseAt: "2026-03-31T17:19:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 59
maintainers: ["OTAKUWeBer", "Vertixx01"]
openGraphImageUrl: "https://opengraph.githubassets.com/3296a12974766044ae61fc604beb0b703d796c104f34b8fb29f8e8bb488573a5/OTAKUWeBer/ChessPilot"
---

An offline chess assistant that reads the board on your screen, asks Stockfish for the best move or Maia for a human-like one, and plays it for you.

  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

## How it works

| | Step | What happens |
| :-: | --- | --- |
| 1 | **Capture** | Takes a screenshot of the screen, kept in memory. Normal play never saves it to disk. |
| 2 | **Detect** | An ONNX vision model finds the board and every piece, with a refined retry for small boards. |
| 3 | **Think** | **Stockfish** picks the best move at the depth you choose, or **Maia** picks the move a human at your chosen rating would play. Both run on your own CPU. |
| 4 | **Play + verify** | Clicks or drags the piece (taps on Android), then captures again to check the move landed. |

Turn on **Auto** and it repeats this every time your opponent replies: it waits, checks the reply is legal, answers, and keeps going until the game ends. If anything looks uncertain, it stops instead of guessing.
