---
repo: "SomethingObvious/jwst-peculiar"
name: "jwst-peculiar"
description: "Finds odd objects in JWST NIRCam mosaics, with artefact tests, Zoobot embeddings and a labelling viewer"
readmeQualityOk: true
url: "https://github.com/SomethingObvious/jwst-peculiar"
homepage: "https://somethingobvious.github.io/jwst-peculiar/"
language: "Python"
languages: ["Python", "Svelte"]
languagePcts: [61, 20]
topics: ["anomaly-detection", "astronomical-images", "astronomy", "astrophysics", "computer-vision", "fits", "galaxies", "james-webb-space-telescope", "jwst", "nircam"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2026-01-03T07:48:06Z"
lastCommitAt: "2026-11-30T19:27:35Z"
lastReleaseAt: "2026-11-30T18:26:24Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 34
maintainers: ["SomethingObvious"]
openGraphImageUrl: "https://opengraph.githubassets.com/e38bd36404a9bb539042fc44034112759b562805c8dfb9f95f74c04047816816/SomethingObvious/jwst-peculiar"
---

# jwst-peculiar

jwst-peculiar looks for odd objects in JWST NIRCam mosaics, like mergers, rings, little red dots and the strange things nobody has a name for. It finds every source in a field, drops the ones that are instrument artefacts, embeds a colour stamp of each with Zoobot and ranks them by how unlike every other object they look. Verdicts you give in its viewer train a small classifier that pushes big ordinary galaxies down the list. Sources too small for a stamp get a second list, ranked on their colours. The [demo](https://somethingobvious.github.io/jwst-peculiar/) is its top 100 in Webb's First Deep Field.

On 148 COSMOS-Web fields (185,811 stamps) it took 2 hours 10 minutes on a laptop CPU to cut and 27 minutes on an RTX 4070 laptop GPU to embed.
