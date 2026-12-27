---
repo: "bjarneo/b2d"
name: "b2d"
description: "A fast 2D game engine for Linux and Android: drawing, physics, sound, input and shaders. Your loop is the game."
readmeQualityOk: true
url: "https://github.com/bjarneo/b2d"
homepage: "https://bjarneo.github.io/b2d/"
language: "C"
languages: ["C"]
languagePcts: [79]
topics: ["2d", "box2d", "game-development", "game-engine", "gamedev", "linux", "opengl", "sdl3", "android"]
stars: 19
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-24T21:35:22Z"
lastCommitAt: "2026-12-27T10:36:32Z"
lastReleaseAt: "2026-12-27T10:37:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 44
maintainers: ["bjarneo"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee6d7bd44e83919a7ad15688298f6eacc42683345a684e5e8136e3217ed53e0d/bjarneo/b2d"
---

Open a window. Loop. Draw. That is a whole game:

```blood
namespace hello

pub fn main() fails { b2d.Error } {
    provide { b2d.Host } {
        let g = b2d.open(b2d.Setup { title: "Hello" })?
        defer g.close()
        let x: f32 = 100.0

        while g.next() {
            if g.down(.Right) { x += 400.0 * g.dt() }
            g.color(b2d.hex(0xFF3B4E))
            g.circle(x, 360.0, 50.0)
        }
    }
}
```

There are no callbacks, no scene files and no hidden state. Your loop is the game.

## Ten games to play and to read

Each one is a single file, and they share a small [kit](https://github.com/bjarneo/b2d/blob/HEAD/examples/kit/src/kit.blood). None of them has an image or a sound file: the code draws every picture and makes every sound. Leave a game alone, and it plays itself.

New here? Read [hello](https://github.com/bjarneo/b2d/blob/HEAD/examples/hello/src/main.blood) first, then [tumble](https://github.com/bjarneo/b2d/blob/HEAD/examples/tumble/src/main.blood). The [guide to the examples](https://github.com/bjarneo/b2d/blob/HEAD/examples/README.md) tells what you learn from each game.
