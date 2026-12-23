---
repo: "louistrue/ids-flow"
name: "ids-flow"
description: "Visual editor for creating and validating buildingSMART IDS specifications with drag-and-drop interface and real-time XML export"
readmeQualityOk: true
url: "https://github.com/louistrue/ids-flow"
homepage: "https://www.idsedit.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [79]
topics: ["bim", "ids", "reactflow"]
stars: 29
forks: 2
openIssues: 2
closedIssues: 20
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2025-10-13T12:36:30Z"
lastCommitAt: "2026-12-23T09:45:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 37
maintainers: ["louistrue"]
openGraphImageUrl: "https://opengraph.githubassets.com/5dd10d19f30eb247c201fbb744d132b780cf9d69a3353cb6c13e21416f976ddf/louistrue/ids-flow"
---

# IDSedit

A visual editor for creating Information Delivery Specifications (IDS) files with automatic validation.

## Features

- **Visual Graph Editor**: Drag-and-drop interface for creating IDS specifications
- **Real-time Validation**: Automatic, fully in-browser validation, no backend required. IDS XML structure is parsed with [`@ifc-lite/ids`](https://www.npmjs.com/package/@ifc-lite/ids); the IFC schema audit (entities, property sets, datatypes) and recommendations are IDSedit's own checks. The official buildingSMART IDS Audit Tool is .NET and is not run here.
- **Multiple Node Types**: Support for all IDS facet types (Entity, Property, Attribute, Classification, Material, PartOf, Restriction)
- **Template System**: Pre-built specification templates
- **Export/Import**: Save and load canvas configurations
- **IDS XML Export**: Generate compliant IDS XML files

## Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd idsedit
   ```

2. **Install dependencies**
   ```bash
   corepack enable   # once, provides the pinned pnpm
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```
