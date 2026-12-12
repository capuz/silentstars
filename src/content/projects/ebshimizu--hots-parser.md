---
repo: "ebshimizu/hots-parser"
name: "hots-parser"
description: "A node-based Heroes of the Storm match parser"
readmeQualityOk: true
url: "https://github.com/ebshimizu/hots-parser"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 13
forks: 5
openIssues: 0
closedIssues: 35
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2018-07-21T16:42:44Z"
lastCommitAt: "2026-12-12T21:24:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 54
maintainers: ["meadowsjared"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d57d70d7ad2b4db41bc726ae940e43f5fa8a783b636b8e114205b0cc9da3c8a/ebshimizu/hots-parser"
---

# hots-parser

A node-based Heroes of the Storm parser.

## Setup

### From npm

`npm add hots-parser`

### From Repository

```
git clone
cd hots-parser
npm install
```

## Updating the Parser

`hots-parser` relies on [heroprotocol.js](https://github.com/nydus/heroprotocol) to access the StormReplay files.
These files are pulled directly from the Blizzard [heroprotocol](https://github.com/blizzard/heroprotocol) repository.
If you're running this on a server, you will need to monitor the Blizzard repository and run `node node_modules/heroprotocol/postinstall.js`
to keep the parser up to date.

Note that `hots-parser` will throw an `unverifiedBuild` error if I have not personally verified
that the new build works correctly with the parser. You'll have to also monitor this module for updates to
keep everything updated. It might be best to run `postinstall.js` after updating this module just to be safe.

## Usage

```
const Parser = require('hots-parser')
```

### processReplay()

`Parser.processReplay(file, options = {})`

Main replay processing function.

**Arguments**

`file` - String containing the path to the replay file.
