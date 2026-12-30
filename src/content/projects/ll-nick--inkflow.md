---
repo: "ll-nick/inkflow"
name: "inkflow"
description: "Beautiful slides from SVG. Your editor, your style."
readmeQualityOk: true
url: "https://github.com/ll-nick/inkflow"
homepage: "https://ll-nick.github.io/inkflow/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [64, 21]
stars: 7
forks: 3
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2026-05-17T21:01:28Z"
lastCommitAt: "2026-12-30T11:07:57Z"
lastReleaseAt: "2026-10-16T09:13:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 69
maintainers: ["ll-nick", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3d6ed039b26c1eb8c1f3fe4cea9155d2dd40609f2ff68946d506c5b3e095957/ll-nick/inkflow"
---

> **Early-stage software.**
> Expect bugs, missing features, and breaking changes.

## The idea in under 40 seconds

[Watch on GitHub](https://github.com/user-attachments/assets/426628b3-817b-4861-b4eb-974bf9fdaf37)

At first, `inkflow serve` is launched in the terminal in the bottom left.
It builds the slide deck and serves it to the browser.
Using the `o` key, the browser in the middle of the screen opens to the presentation.

After navigating to the second slide, the Inkscape editor on the right is used to edit the SVG the slide is based on.
The slide is automatically reloaded in the browser upon saving the file.

Using a morph transition, we move on to the third slide.
This one makes use of Markdown to fill in a predefined content zone in the SVG.

The terminal on the top left (*I use Neovim by the way*) shows the `deck.py` file.
It is where things like slide order, transitions, animations, and Markdown content are defined.
I then switch to the Markdown file referenced for slide three for a quick edit—hot reloading the slide in the browser just like before.
