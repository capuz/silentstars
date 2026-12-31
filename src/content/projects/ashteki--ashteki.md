---
repo: "Ashteki/ashteki"
name: "ashteki"
description: "The code used to run ashteki.com"
readmeQualityOk: true
url: "https://github.com/Ashteki/ashteki"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["game", "mongodb", "node-js", "reactjs"]
stars: 12
forks: 16
openIssues: 20
closedIssues: 1421
watchers: 2
contributors: 76
recentReleases: 0
createdAt: "2020-10-15T15:28:59Z"
lastCommitAt: "2026-12-31T11:26:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 83
maintainers: ["danj3000"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb3285a5ec162cdfe234efb78f1199105dbf06e9ea0674d111285046dc4cf4cd/Ashteki/ashteki"
---

# Ashteki

A web based implementation of the Ashes Ascendancy card game. This is the respository for the code that runs ashteki.com, which allows people to play Ashes Ascendancy in their browser. it was a fork of the Keyteki source, with some retrofitting from ringteki.

## Development
The code is written in node.js(server) and react.js(client). There is documentation in the docs folder. 
Get in touch with dijon in the Ashes community discord if you have any questions.

### Setting up

You only need to do this once.

1. Install [Git](https://git-scm.com/), [Node.js](https://nodejs.org/) 22 (22.12 or later) and [Docker Desktop](https://www.docker.com/products/docker-desktop/), and start Docker Desktop.

2. Clone the repository (or your fork of it) and install the packages:

    ```
    git clone https://github.com/Ashteki/ashteki.git
    cd ashteki
    npm install
    ```

3. Create the file `config/local.json5`, which tells the site where to find the databases:

    ```
    {
        mongo: 'mongodb://127.0.0.1:27017/ashteki',
        redisUrl: 'redis://127.0.0.1'
    }
    ```

    Any other setting in `config/default.json5` can be overridden here too. Git ignores this file.
