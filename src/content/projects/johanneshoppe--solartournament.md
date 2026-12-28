---
repo: "JohannesHoppe/SolarTournament"
name: "SolarTournament"
description: "3D-Browser Game, Space-Shooter, Multiplayer, Open-Source, 100% WebGL"
readmeQualityOk: true
url: "https://github.com/JohannesHoppe/SolarTournament"
homepage: "https://solartournament.games"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["webgl", "javascript", "game", "three-js", "threejs", "typescript"]
stars: 19
forks: 8
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2012-03-18T09:25:04Z"
lastCommitAt: "2026-12-28T11:47:29Z"
lastReleaseAt: "2026-10-31T17:37:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 71
maintainers: ["JohannesHoppe"]
openGraphImageUrl: "https://opengraph.githubassets.com/71acc36601ad40b549e4fff4f0b48e74e91a89b7541c137a2c78f19c6e800969/JohannesHoppe/SolarTournament"
---

# SolarTournament

A browser space shooter in an asteroid field, built with [three.js](https://threejs.org/). A physically correct world: no drag, so a ship keeps every bit of speed it burns, no sound in space, no shield that stops a laser, and a careless burn ends in a rock.

What flies, collides, burns and breaks behaves the way it would out there, as long as it stays fun.

## Run

```
npm ci
npm run dev        # http://127.0.0.1:5173/
npm test           # unit tests (Vitest)
npm run coverage   # the unit tests with their coverage, each folder held to its floor
npm run e2e        # browser tests (Playwright; first once: npm run e2e:install)
npm run jobs       # the story's jobs flown by a simulated Host of middling skill (npm run jobs:casual: a casual Host)
npm run story      # the whole story flown in one sitting by a middling and a casual simulated Host, with a play test's report
npm run bench      # benchmark in the test browser (see Performance); PROFILE=pixel8 as the reference phone
npm run build      # static site in dist/ (the voices and the types first; the workflow CI runs the tests before it goes live)
```
