---
repo: "cliffe/BreakEscape"
name: "BreakEscape"
description: "A cyber security puzzle game"
readmeQualityOk: true
url: "https://github.com/cliffe/BreakEscape"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [52, 21]
stars: 7
forks: 2
openIssues: 4
closedIssues: 19
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2024-11-26T14:17:26Z"
lastCommitAt: "2026-12-21T14:28:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 77
maintainers: ["cliffe"]
openGraphImageUrl: "https://opengraph.githubassets.com/27149bffc6aa5dfae482916bc2b0220daf921ba00421917ffb3e9ae040084beb/cliffe/BreakEscape"
---

# BreakEscape Rails Engine

Cyber security training escape room game as a mountable Rails Engine.

## Features

- 24+ cyber security escape room scenarios
- Server-side progress tracking with 2-table schema
- Randomized passwords per game instance via ERB
- JIT Ink script compilation for NPC dialogue
- Polymorphic player support (User/DemoUser)
- Pundit authorization
- RESTful API for game state management
- Session-based state persistence

## Installation

There are two ways to run it: stand alone, or mounted inside an existing Rails app.

### Stand alone (run on your own PC)

The repo contains a small host Rails app with the engine mounted, so that you can run the game on your own PC, running the server locally.

On a clean **Ubuntu 22.04** VM:

```bash
sudo apt update
sudo apt install -y git ruby-full build-essential libsqlite3-dev sqlite3

git clone https://github.com/cliffe/BreakEscape.git
cd BreakEscape

bundle install                              # installs Rails and everything else
bundle exec rails db:create db:migrate
bundle exec rails db:seed                   # creates the missions from scenarios/
./start_server.sh
```
