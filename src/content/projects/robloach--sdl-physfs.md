---
repo: "RobLoach/SDL_PhysFS"
name: "SDL_PhysFS"
description: "PhysFS virtual file system support for SDL to load assets from .zip files."
readmeQualityOk: true
url: "https://github.com/RobLoach/SDL_PhysFS"
language: "C"
languages: ["C"]
languagePcts: [90]
topics: ["sdl2", "physfs", "single-header", "sdl"]
stars: 11
forks: 1
openIssues: 1
closedIssues: 21
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2022-02-06T21:43:48Z"
lastCommitAt: "2026-12-13T18:18:44Z"
lastReleaseAt: "2026-07-12T18:23:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 60
maintainers: ["RobLoach"]
openGraphImageUrl: "https://opengraph.githubassets.com/b7dcd2cb18b1d90fbdd82216fa4deb78bd28bf3fb402a6091202fb2057e02855/RobLoach/SDL_PhysFS"
---

# SDL_PhysFS

[PhysicsFS](https://github.com/icculus/physfs) is a portable flexible file I/O abstraction library. `SDL_PhysFS` builds upon [PhysFS's physfsrwops.h](https://github.com/icculus/physfs/blob/main/extras/physfsrwops.h) to ease the integration between SDL and PhysFS to load assets from *.zip* files.

## Dependencies

- [SDL](https://github.com/libsdl-org/SDL) 3.x
  - For SDL 2, see the [2.x branch](https://github.com/RobLoach/SDL_PhysFS/tree/2.x)
- [PhysFS](https://github.com/icculus/physfs)

## Example

``` c
#include <SDL3/SDL.h>

#define SDL_PHYSFS_IMPLEMENTATION
#include "SDL_PhysFS.h"

int main(int argc, char* argv[]) {
    // Initialize PhysFS
    SDL_PhysFS_Init(argv[0]);

    // Mount
    SDL_PhysFS_Mount("assets.zip", "assets");

    // Load a surface from assets.zip
    SDL_Surface* dog = SDL_PhysFS_LoadBMP("assets/dog.bmp");

    // Clean up
    SDL_DestroySurface(dog);
    SDL_PhysFS_Quit();
    SDL_Quit();

    return 0;
}
```

## Usage with CMake

`SDL_PhysFS` is a header-only `INTERFACE` library. Pull it in with `add_subdirectory()` or [FetchContent](https://cmake.org/cmake/help/latest/module/FetchContent.html) and link the `SDL_PhysFS` target:
