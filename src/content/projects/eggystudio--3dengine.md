---
repo: "EggyStudio/3DEngine"
name: "3DEngine"
description: "A C# engine on SDL3, Vulkan, ImGui and Slang. Raylib's design over a Bevy-style ECS and scheduler, scripted with its own Unity-style behaviors. Implementing Radiance Cascades. [e3d.cs]"
readmeQualityOk: true
url: "https://github.com/EggyStudio/3DEngine"
homepage: "https://discord.gg/c3UtTVNbRb"
language: "C#"
languages: ["C#"]
languagePcts: [90]
topics: ["nuget", "csharp", "ecs", "dotnet", "sdl3", "vulkan", "3dengine", "slang", "cli", "radiance-cascades"]
stars: 96
forks: 8
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 1
createdAt: "2022-10-12T07:55:28Z"
lastCommitAt: "2026-12-03T02:46:11Z"
lastReleaseAt: "2026-11-09T16:58:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 52
maintainers: ["EggyStudio"]
openGraphImageUrl: "https://opengraph.githubassets.com/cafd4527737aadfa4b1af89ece55772ea229ec23344a2ddf1e84ea9c4f707559/EggyStudio/3DEngine"
---

[Devlog](https://github.com/EggyStudio/3DEngine/blob/main/DEVLOG.md) [Cheatsheet](https://github.com/EggyStudio/3DEngine/blob/main/CHEATSHEET.md) [BevyCSharp](https://github.com/EggyStudio/BevyCSharp)

# 3D Engine

A C# engine on SDL3, Vulkan, ImGui and Slang. Raylib's design over a Bevy-style ECS and scheduler,
scripted with its own Unity-style behaviors. Implementing Radiance Cascades. [e3d.cs]

`scenes_sponza`, `./e3d scenes fetch intel-sponza` and `dotnet run --project 3DEngine.Examples -- scenes_sponza`

```csharp
using Engine;
using static Engine.E3D;

InitWindow(800, 450, "[core] basic window");
SetTargetFPS(60);

while (!WindowShouldClose())
{
    BeginDrawing();
    ClearBackground(Color.RayWhite);
    DrawText("Congrats! You created your first window!", 190, 200, 20, Color.LightGray);
    EndDrawing();
}

CloseWindow();
```
