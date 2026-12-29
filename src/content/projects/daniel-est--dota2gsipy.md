---
repo: "Daniel-EST/dota2gsipy"
name: "dota2gsipy"
description: "A Python library to interface the Game State Integration in Dota 2."
readmeQualityOk: true
url: "https://github.com/Daniel-EST/dota2gsipy"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["dota2", "gamestate-integration", "games", "moba", "python", "gsi", "dota2gsi"]
stars: 11
forks: 5
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-01-04T20:46:10Z"
lastCommitAt: "2026-12-29T14:36:27Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 45
maintainers: ["Daniel-EST"]
openGraphImageUrl: "https://opengraph.githubassets.com/b13884fc6a415ea2cb7d872f9a8c08e060411174170b33b5851f8d9e977c5d5a/Daniel-EST/dota2gsipy"
---

# dota2gsipy

A Python library to interface the Game State Integration in Dota 2.

Dota 2 can send the state of your game to a local address as it changes. dota2gsipy listens for those updates and turns each one into a typed `GameState` object. It has no dependencies.

```python
from dota2gsipy import GameState, GSIServer

server = GSIServer(token="TOKENHERE")

@server.on_update
def show(state: GameState) -> None:
    print(f"{state.hero.name}: {state.player.gold} gold")

server.run()  # Ctrl+C stops it cleanly
```

## Installation

Requires Python 3.15 or newer.

```
pip install dota2gsipy
```

## Setting up Dota 2

1. In Steam, open Dota 2's properties and add `-gamestateintegration` to the launch options.
2. Copy [`gamestate_integration_dota2gsi.cfg`](https://github.com/Daniel-EST/dota2gsipy/blob/master/examples/gamestate_integration/gamestate_integration_dota2gsi.cfg) to the `gamestate_integration` folder for your system, listed below. Create the folder if it does not exist. The file name must start with `gamestate_integration_`.
3. Change `TOKENHERE` to a token of your own, and pass the same one to `GSIServer`.
4. Restart Dota 2.

Default location of the folder:
