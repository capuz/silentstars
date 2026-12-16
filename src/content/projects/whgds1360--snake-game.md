---
repo: "whgds1360/snake-game"
name: "snake-game"
description: "Modern classic Snake game in Python (Tkinter)."
originalDescription: "Современная классическая Змейка на Python (Tkinter)."
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/whgds1360/snake-game"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["oop", "python", "snake-game", "snake-game-2d", "snake-game-python", "tkinter", "tkinter-game", "tkinter-python"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-17T07:30:30Z"
lastCommitAt: "2026-12-16T16:45:31Z"
lastReleaseAt: "2026-03-17T13:30:35Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 24
maintainers: ["whgds1360"]
openGraphImageUrl: "https://opengraph.githubassets.com/554372b4640b80f798df5a1d329ce454210e205e9d7f4ff3f652c1a431ddcf97/whgds1360/snake-game"
---

# Snake Game
## Implementation of the classic "Snake" game with a modern interface in Python.

## Screenshots

### Gameplay

### Menu screen

### Gameplay

### Game over screen

## 📁 Project structure
snake-game/
├── 📁 game/
│   ├── 📁 entities/
│   │   ├── 📄 Food.py        # Food (generation, rendering)
│   │   └── 📄 Snake.py       # Snake (rendering the initial snake, collisions)
│   │
│   ├── 📁 scenes/
│   │   ├── 📄 LoadScreen.py  # Loading screen (at game launch)
│   │   ├── 📄 Menu.py        # Menu screen
│   │   ├── 📄 LoseScreen.py  # Lose screen
│   │   ├── 📄 WinScreen.py   # Win screen
│   │   └── 📄 Game.py        # Main game scene
│   │
│   ├── 📁 utils/
│   │   ├── 📄 ResourceManager.py   # Resource management
│   │   └── 📄 Move.py              # Snake movement control (Direction, segment rendering)
│   │
│   ├── 📁 assets/
│   │   │ └── 📁 icon/
│   │   │      └── 🖼️ app_icon.ico # application icon
│   │   └── 📁 scenes/
│   │        ├── ️️🖼️ BackGroundMenu.jpg  # Menu background
│   │        ├── ️️🖼️ BackGroundGame.jpg  # Game screen background
│   │        ├── ️️🖼️ LoadScreen.png      # Loading screen background
│   │…
