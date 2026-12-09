---
repo: "RobLoach/raylib-umka"
name: "raylib-umka"
description: "Umka language bindings for raylib."
readmeQualityOk: true
url: "https://github.com/RobLoach/raylib-umka"
homepage: "https://robloach.github.io/raylib-umka/"
language: "C"
languages: ["C"]
languagePcts: [95]
topics: ["raylib", "umka"]
stars: 8
forks: 2
openIssues: 12
closedIssues: 6
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2022-10-08T07:43:35Z"
lastCommitAt: "2026-12-09T17:15:08Z"
lastReleaseAt: "2023-03-18T19:41:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 83
undervaluedScore: 42
maintainers: ["RobLoach"]
openGraphImageUrl: "https://opengraph.githubassets.com/650e8681ad1c48de4053203f4d1897d405c6b2df1b5e96a57889fd4bf1fca952/RobLoach/raylib-umka"
---

# raylib-umka

[Umka](https://github.com/vtereshkov/umka-lang) scripting language bindings for [raylib](https://github.com/raysan5/raylib), a simple and easy-to-use library to enjoy videogames programming.

> [Go to Playground](https://robloach.github.io/raylib-umka/)

## Example

``` umka
import "raylib.um"

fn main() {
    screenWidth := 800
    screenHeight := 450

    raylib::InitWindow(screenWidth, screenHeight, "Hello World!")

    raylib::SetTargetFPS(60)

    for !raylib::WindowShouldClose() {

        raylib::BeginDrawing()

        raylib::ClearBackground(raylib::RAYWHITE)

        raylib::DrawText("Congrats! You created your first raylib-umka window!", 150, 200, 20, raylib::LIGHTGRAY)

        raylib::EndDrawing()
    }
    raylib::CloseWindow()
}
```

``` bash
raylib-umka core_basic_window.um
```

## Features

- [x] raylib
- [x] raymath
- [ ] raygui
- [ ] reasings
- [x] rlgl

## Development

Some information about how to compile the Umka bindings.

### API

To integrate the raylib Umka module into your own Umka instance...

``` c
#define RAYLIB_UMKA_IMPLEMENTATION
#include "raylib-umka.h"

// ...

umkaAddRaylib(umka);
```
