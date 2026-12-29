---
repo: "mcneel/ghgl"
name: "ghgl"
description: "OpenGL shader support in Grasshopper"
readmeQualityOk: true
url: "https://github.com/mcneel/ghgl"
language: "C#"
languages: ["C#"]
languagePcts: [99]
stars: 72
forks: 14
openIssues: 14
closedIssues: 10
watchers: 32
contributors: 23
recentReleases: 0
createdAt: "2018-01-26T19:36:13Z"
lastCommitAt: "2026-12-29T23:03:03Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 87
undervaluedScore: 22
maintainers: ["sbaer"]
openGraphImageUrl: "https://opengraph.githubassets.com/332a8f387d81e05a1a1b7d1d9a33496c67b60584325219bbb71d118d4747efff/mcneel/ghgl"
---

# ghgl
OpenGL shader support in Grasshopper

See the wiki for instructions to use
https://github.com/mcneel/ghgl/wiki

Bugs and wishes can be found at
https://mcneel.myjetbrains.com/youtrack/issues/GHGL

-----

Videos on using GhGL can be found on youtube at
https://www.youtube.com/playlist?list=PLs-XUlmGDNIxuQTOSBrknv5EvlrpGCxTs

#### Slang shaders

New components use the [Slang](https://shader-slang.org) shading language and draw with
`Rhino.Display.ShaderProgram`, which needs Rhino 9.4 and works with every display technology that
Rhino supports, including Metal on Mac. The source has one `[shader("vertex")]` and one
`[shader("fragment")]` function.
