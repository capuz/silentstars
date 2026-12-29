---
repo: "marcodpt/nostracker"
name: "nostracker"
description: "A website dedicated to collecting information from the nostr network"
readmeQualityOk: true
url: "https://github.com/marcodpt/nostracker"
homepage: "https://marcodpt.github.io/nostracker/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["awesome", "awesome-list", "awesome-lists", "homepage", "nostr", "nostr-client", "nostr-protocol", "nostr-relay", "website"]
stars: 12
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-08-29T19:07:01Z"
lastCommitAt: "2026-12-29T13:54:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 51
maintainers: ["marcodpt"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e08ead8fe9101a0cf1fae7ed975d7f56efedd5efc6b201c071f22c01a15604a/marcodpt/nostracker"
---

#  NosTracker
A website dedicated to collecting information from the nostr network.

[website](https://marcodpt.github.io/nostracker/)

## ❤️ Features
 - A website equivalent to caniuse for nostr NIPs.
 - Relevant information (stars, issues, license, last commit, etc.) and easy search.

## 📢 Add my repository.
Go to the
[data.json](https://github.com/marcodpt/nostracker/blob/main/data.json)
file.

And add the following object to the end of the array.

```json
{
  "gh": "owner/repo",
  "category": "clients|relays|libraries|tools|informations",
  "spec": []
}
```

For example, for the damus application it is filled in as follows:

```json
{
  "gh": "damus-io/damus",
  "category": "clients",
  "spec": [
    "NIP-01",
    "NIP-04",
    "NIP-08",
    "NIP-10",
    "NIP-12",
    "NIP-19",
    "NIP-21",
    "NIP-25",
    "NIP-42",
    "NIP-56"
  ]
}
```

After adding your repository, run the command
[check.py](https://github.com/marcodpt/nostracker/blob/main/check.py)
to perform a check:
```
./check.py
```

If applicable, edit instead of adding a new item.

Only open source repositories and pull requests from repository members will be
accepted.
