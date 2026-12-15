---
repo: "Amayyas/ChessTrainer"
name: "ChessTrainer"
description: "AI-powered chess trainer — coach, play, puzzles and an arcade mode. Client-side Stockfish in a Web Worker; Supabase backend with a realtime leaderboard and cross-device progression. Built with React + TypeScript."
readmeQualityOk: true
url: "https://github.com/Amayyas/ChessTrainer"
homepage: "https://chesstrainer.fr"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["chess", "chess-engine", "chess-trainer", "postgresql", "react", "realtime", "row-level-security", "spa", "stockfish", "supabase"]
stars: 5
forks: 0
openIssues: 7
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2025-06-25T05:10:54Z"
lastCommitAt: "2026-12-15T09:55:35Z"
lastReleaseAt: "2026-11-13T19:21:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 77
maintainers: ["Amayyas", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/61c08c74ba40893a4c675f5ae2b19b49cb23a76f0ba7d295661cbb3054645850/Amayyas/ChessTrainer"
discussionCount: 0
---

# ChessTrainer AI

**[chesstrainer.fr](https://chesstrainer.fr)** — live, free, and playable without
an account.

A chess trainer that analyses your games with Stockfish, explains what each move
was worth, and turns practice into something you actually come back to.

Every mode is playable without an account. The interface is in French — the app
targets French-speaking learners — while the codebase is English throughout.

## What it does

**AI Coach** — play both sides and get a running evaluation, a grade for every
move on seven tiers, from the engine's own move down to a blunder, measured by
the centipawns it lost against the best line, and the best continuation drawn as
an arrow. [How a move is graded](https://github.com/Amayyas/ChessTrainer/blob/HEAD/docs/move-grading.md). Hints are
revealed one step at a time, so you can ask for a nudge instead of the answer.
The opening is named as it is played, in French, with the move that left
theory. Finished games can be replayed move by move, and from any move graded a
mistake or a blunder, the position before it can be taken up against the
engine to look for better — as practice, which earns no progression.
