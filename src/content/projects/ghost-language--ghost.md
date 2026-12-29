---
repo: "ghost-language/ghost"
name: "ghost"
description: "The Ghost Programming Language"
readmeQualityOk: true
url: "https://github.com/ghost-language/ghost"
homepage: "https://ghostlang.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["ghost", "go", "scripting-language", "embeddable", "embeddable-scripting-language"]
stars: 71
forks: 3
openIssues: 0
closedIssues: 44
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2020-05-29T14:45:42Z"
lastCommitAt: "2026-12-29T00:11:30Z"
lastReleaseAt: "2020-11-28T03:41:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 91
undervaluedScore: 48
maintainers: ["kaidesu"]
openGraphImageUrl: "https://opengraph.githubassets.com/42a8d2459398acea759d0f21b12f3dae764a6caf65f74fe14b87c5116d565fd4/ghost-language/ghost"
discussionCount: 2
---

# Ghost

Ghost is a small, fast scripting language that is a joy to read and write. It runs scripts, web servers and apps in
the terminal by itself, and it is made to live inside of other programs, such as games.

```ghost
import { Route, listen } from "ghost:http";

enum Mood { Calm, Restless, Gone }

class Spirit {
    constructor(readonly name: string, readonly mood: Mood = Mood.Calm) {}

    get title() { return `${this.name}, who is ${this.mood.name.toLowerCase()}`; }
}

const spirits = [new Spirit("Wisp"), new Spirit("Ada", Mood.Restless)];

Route.get("/", request => (
    <ul>
        {spirits.map(spirit => <li>{spirit.title}</li>)}
    </ul>
));

console.log(listen(8000).url);
```
