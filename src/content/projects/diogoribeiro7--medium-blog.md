---
repo: "DiogoRibeiro7/Medium-Blog"
name: "Medium-Blog"
description: "Some Jupyter Notebooks that were published in my Medium Blog"
readmeQualityOk: true
url: "https://github.com/DiogoRibeiro7/Medium-Blog"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "Python"]
languagePcts: [77, 22]
topics: ["blog", "data-science", "jupyter-notebook", "tutorials"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2019-04-22T20:33:32Z"
lastCommitAt: "2026-12-01T23:59:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 83
maintainers: ["DiogoRibeiro7"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/182863568/edcb5227-85ab-4981-8f76-7c366225f23b"
---

# Medium-Blog

The code, data, results and figures behind my articles on [Medium](https://medium.com/@diogo-ribeiro-1975). Every article that reports a number has a folder here with the code that produces it. The manuscripts are kept separately, in the private [research-articles-medium](https://github.com/DiogoRibeiro7/research-articles-medium) repository.

## How the articles link here

Recent articles link to their folder at a pinned commit, so their figures and numbers keep pointing at the code that produced them after the folder changes. Two rules follow from that:

- Merge pull requests with a merge commit, not a squash or a rebase, so the commit an article pins stays in the history of `main`.
- Do not rewrite the history of `main` or rename a folder an article links to. Older folders keep their original names, spaces included, for this reason. If a folder has to move, leave a README in its place that says where it went, as [`portugal-housing-generations/`](https://github.com/DiogoRibeiro7/Medium-Blog/blob/HEAD/portugal-housing-generations/) does.
