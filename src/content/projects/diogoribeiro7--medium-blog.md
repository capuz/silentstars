---
repo: "DiogoRibeiro7/Medium-Blog"
name: "Medium-Blog"
description: "Some Jupyter Notebooks that were published in my Medium Blog"
readmeQualityOk: true
url: "https://github.com/DiogoRibeiro7/Medium-Blog"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "Python"]
languagePcts: [74, 25]
topics: ["blog", "data-science", "jupyter-notebook", "tutorials"]
stars: 6
forks: 2
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2019-04-22T20:33:32Z"
lastCommitAt: "2026-12-08T18:01:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 74
maintainers: ["DiogoRibeiro7", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/182863568/edcb5227-85ab-4981-8f76-7c366225f23b"
---

# Medium-Blog

The code, data, results and figures behind my articles on [Medium](https://medium.com/@diogo-ribeiro-1975). Every article that reports a number has a folder here with the code that produces it. The manuscripts are kept separately, in the private [research-articles-medium](https://github.com/DiogoRibeiro7/research-articles-medium) repository.

## How the articles link here

Recent articles link to their folder at a pinned commit or tag, so their figures and numbers keep pointing at the code that produced them after the folder changes. After every merge, [`tag-companions`](https://github.com/DiogoRibeiro7/Medium-Blog/blob/HEAD/.github/workflows/tag-companions.yml) tags each companion folder (a folder with an `output.txt`) whose files or data contract the merge changed as `<folder>-v<N>` (`-v1` first, then `-v2`, and so on). New articles pin that tag, for example `https://raw.githubusercontent.com/DiogoRibeiro7/Medium-Blog/<folder>-v1/<folder>/publication_figures/fig1.png`: a tag survives squash merges and branch deletion, and a new version is one string in the article. Folders merged before the workflow existed got their `-v1` on its first run.
