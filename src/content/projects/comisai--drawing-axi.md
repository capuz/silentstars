---
repo: "comisai/drawing-axi"
name: "drawing-axi"
description: "A command-line tool that lets AI agents read CAD drawings saved as PDF: layers, labels, scale, pipe runs and counts. An AXI for Comis."
readmeQualityOk: true
url: "https://github.com/comisai/drawing-axi"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai-agents", "axi", "cad", "cli", "construction", "pdf", "quantity-takeoff", "toon", "typescript"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-20T11:15:20Z"
lastCommitAt: "2026-12-15T09:56:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 51
maintainers: ["anconina", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ec530c660b8b095ab40cde11e395401db9484c66e1ace62034b8ad91b9f2946/comisai/drawing-axi"
---

# drawing-axi

A command-line tool that lets AI agents read CAD drawings saved as PDF: the layers, the labels, the scale, the length of pipe on each layer by size, riser tags, symbols, the legend and floor areas. It is built for quantity takeoff: turning a plumbing, fire or drainage plan into the rows of a bill of quantities.

A PDF plotted from a CAD program keeps much more than a picture. It keeps the drawing's named layers, one per system. It keeps every label as hidden text with its position. A text extractor and a rendered image show neither, so an agent that reads the sheet that way measures by colour and counts by eye. drawing-axi reads what the file really holds.

drawing-axi is an AXI, an [agent experience interface](https://axi.md). Every command:
- prints compact [TOON](https://github.com/toon-format/toon) text on stdout, bounded in size;
- refuses bad input and says exactly what is wrong;
- ends with hints for the next command, as a TOON list, so the whole output decodes as one document;
- reads local files and never uses the network.

It was built to run inside Comis, and it also works on its own.
