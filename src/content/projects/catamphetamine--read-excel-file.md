---
repo: "catamphetamine/read-excel-file"
name: "read-excel-file"
description: "Read *.xlsx files in a browser or Node.js. Parse to JSON with a strict schema."
readmeQualityOk: true
url: "https://github.com/catamphetamine/read-excel-file"
homepage: "https://catamphetamine.gitlab.io/read-excel-file/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
stars: 331
forks: 61
openIssues: 2
closedIssues: 115
watchers: 5
contributors: 12
recentReleases: 0
createdAt: "2018-03-21T00:21:23Z"
lastCommitAt: "2026-12-19T16:46:32Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 92
undervaluedScore: 41
maintainers: ["catamphetamine", "zzoraemon043", "OsamaAnsar"]
openGraphImageUrl: "https://opengraph.githubassets.com/be92e26e417421b4349363229715e42573f9f7b739674d6533a03a29637eaf49/catamphetamine/read-excel-file"
---

# read-excel-file

Read `.xlsx` files in a browser or Node.js.

[Demo](https://catamphetamine.gitlab.io/read-excel-file/)

Also check out [`write-excel-file`](https://www.npmjs.com/package/write-excel-file) for writing `.xlsx` files.

######

* Renamed the default export `"read-excel-file"` to `"read-excel-file/browser"`, and it uses [Web Workers](https://developer.mozilla.org/docs/Web/API/Web_Workers_API/Using_web_workers) now.
  * Old: `import readExcelFile from "read-excel-file"`
  * New: `import readExcelFile from "read-excel-file/browser"`
* The minimum required Node.js version is 18.

######
