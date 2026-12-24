---
repo: "aleksandarkoruga/opengltest"
name: "opengltest"
description: "OpenGL implementation for SuperCollider UGen"
readmeQualityOk: true
url: "https://github.com/aleksandarkoruga/opengltest"
language: "C++"
languages: ["C++"]
languagePcts: [70]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2023-02-21T01:32:06Z"
lastCommitAt: "2026-12-24T12:37:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 34
maintainers: ["aleksandarkoruga"]
openGraphImageUrl: "https://opengraph.githubassets.com/b45989bd5e536a9d646327e8d5afa5e9bf358745bd77ba5bb43e970dbf7d3045/aleksandarkoruga/opengltest"
---

# OpenGLTest

Author: Aleksandar Koruga

OpenGL render engine for supercollider.

Audio goes into a fragment shader, the shader renders into a texture and a window, and the pixels of the texture
come back as four audio signals (red, green, blue, alpha). The shader sees its own last two frames, so it can be a
simulation: the default one is a wave equation, i.e. a reverb you can watch.

Check either c++ code or sc files for details. There is a compiled version at
https://github.com/aleksandarkoruga/public-extensions/tree/main/OpenGLTest, but it is older: Windows only, and
with fewer arguments than described here.

TODO: 
- specify vertex array from buffer
- camera control - position, lookat
  
- Buffer variations of plugin ->              Audio in - Buffer out | Buffer In - Buffer Out | Buffer In - Audio Out
- Maybe add visualizer only possibility?      Audio In - No out | Buffer In - No Out
- compute shaders
