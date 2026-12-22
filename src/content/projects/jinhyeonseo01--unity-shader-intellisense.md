---
repo: "jinhyeonseo01/Unity-Shader-Intellisense"
name: "Unity-Shader-Intellisense"
description: "The shader IDE for Unity URP, in your browser. Code intelligence for every URP and Core shader."
readmeQualityOk: true
url: "https://github.com/jinhyeonseo01/Unity-Shader-Intellisense"
homepage: "https://uslearn.clerindev.com/"
language: "HLSL"
languages: ["HLSL", "TypeScript"]
languagePcts: [43, 41]
topics: ["gamedev", "graphics", "hlsl", "shaderlab", "shaders", "unity", "unity3d", "universal-render-pipeline", "urp", "web-ide"]
stars: 30
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2026-02-19T11:41:25Z"
lastCommitAt: "2026-12-22T12:55:46Z"
lastReleaseAt: "2026-12-21T20:42:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["jinhyeonseo01"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8fbd7bf098ceafecbaa72e55306a92fb7f8187b26d884336ed89990d5871e2e/jinhyeonseo01/Unity-Shader-Intellisense"
discussionCount: 1
---

Go to definition across URP and Core, see which <code>#if</code> blocks your keywords compile, and trace every <code>#include</code>:<br />
in the browser with the <b>Unity Shader Web IDE</b>, and in your own project with the <b>VS Code extension</b>.</p>

---

URP's shader code is spread over hundreds of headers. A single `Lit.shader` pass pulls in dozens of files, macros wrap most of the API, and `#pragma multi_compile` keywords decide which `#if` blocks exist at all. In a plain text editor you grep for definitions, guess which branch compiles, and find your mistakes only when Unity compiles.

Unity Shader IntelliSense analyzes shaders the way Unity compiles them: one shader pass at a time, with the keywords and the platform defines of a real rendering setup. That one engine drives two tools.
