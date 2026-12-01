---
repo: "daimor/BlocksExplorer"
name: "BlocksExplorer"
description: "Database Blocks Explorer for InterSystems Caché"
readmeQualityOk: true
url: "https://github.com/daimor/BlocksExplorer"
language: "JavaScript"
languages: ["JavaScript", "ObjectScript"]
languagePcts: [46, 39]
topics: ["intersystems-cache", "cacheobjectscript", "intersystems", "intersystems-atelier", "cacheobjectscript-udl"]
stars: 15
forks: 6
openIssues: 2
closedIssues: 1
watchers: 6
contributors: 2
recentReleases: 0
createdAt: "2015-09-19T22:58:38Z"
lastCommitAt: "2026-12-01T11:59:27Z"
lastReleaseAt: "2015-11-23T16:41:15Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 86
undervaluedScore: 33
maintainers: ["daimor"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d98516c7c4eaacc5fa3aa4816825ebe7938b0f15944cf562136af52aeca8bc3/daimor/BlocksExplorer"
---

# Blocks Explorer
 
Database Blocks Explorer for InterSystems IRIS/Caché

#### Key features
##### Tree explorer
+ Shows tree of database blocks;
+ Export tree as SVG or PNG image;
+ Shows every node in the block;
+ Open any block just by clicking on node in parent block;
+ Reload block info by clicking at the same node second time;
+ Zoom in and out, fit and navigator;
+ Easy way to switch between view modes (tree/map);

##### Fragmentation map
+ Shows every block with the same colour for every globals;
+ Legend for globals;
+ In the IRIS image the map is read straight from the database file by [`blocksmap`](#blocksmap-map-generator-in-rust)
  (`/rest/map`). The server runs it in the background and the page shows a progress bar; databases with more than
  60,000 blocks are drawn grouped (one cell stands for several blocks, hover shows the range), so a database of any
  size stays drawable. Images without the program (Caché)
  collect the map block by block through IRIS, as before;
