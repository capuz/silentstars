---
repo: "ConvergentMachines/delta-api"
name: "delta-api"
description: "Mutation-Based Reactivity for JavaScript"
readmeQualityOk: true
url: "https://github.com/ConvergentMachines/delta-api"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["reflection", "interception", "events", "observer", "object-observe", "array-observe"]
stars: 23
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2020-03-23T23:09:42Z"
lastCommitAt: "2026-12-01T21:48:30Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded"]
healthScore: 89
undervaluedScore: 27
maintainers: ["oxharris"]
openGraphImageUrl: "https://opengraph.githubassets.com/9618aa3296e579fb224822536807cafc40ed0c696cabcd66d4348fad0d1b204e/ConvergentMachines/delta-api"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/webqit"]
---

# Observer API – _Mutation-Based Reactivity for JavaScript_

---

> **Important**
>
> 🚀 **Observer is transitioning from "@webqit/observer" to "@convergentmachines/delta-api".**

Observe and intercept operations on arbitrary JavaScript objects and arrays using a utility-first, general-purpose reactivity API!

This API re-explores the unique design of the retired [Object.observe()](https://web.dev/es7-observe/) API and unifies that with the rest of JavaScript's metaprogramming APIs: `Proxies`, `Reflect`, `Object`!

Observer comes as one little API for all things _object observability_. (Only `~5.8KiB min|zip`)

```js
const obj = {};

// Observe all property changes
Observer.observe(obj, (mutations) => {
  mutations.forEach(mutation => {
    console.log(`${mutation.type}: ${mutation.key} = ${mutation.value}`);
  });
});

Observer.set(obj, 'count', 5);
Observer.deleteProperty(obj, 'oldProp');
```
