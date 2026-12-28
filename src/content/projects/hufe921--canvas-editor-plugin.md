---
repo: "Hufe921/canvas-editor-plugin"
name: "canvas-editor-plugin"
description: "plugins for canvas-editor"
readmeQualityOk: true
url: "https://github.com/Hufe921/canvas-editor-plugin"
homepage: "https://hufe.club/canvas-editor-plugin"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["canvas-editor", "plugin", "barcode", "codeblock", "docx-generator", "floating-toolbar", "docx", "excel"]
stars: 130
forks: 62
openIssues: 0
closedIssues: 32
watchers: 7
contributors: 3
recentReleases: 0
createdAt: "2023-07-06T06:05:53Z"
lastCommitAt: "2026-11-06T12:02:37Z"
status: "quiet"
tags: ["solo_builder"]
healthScore: 61
undervaluedScore: 31
maintainers: ["Hufe921", "ChefTaco"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3f4550abf9ecfe15c1c129011a4b385790e4303e12699301d1d94cda519541f/Hufe921/canvas-editor-plugin"
---

## plugin list

- @hufe921/canvas-editor-plugin-barcode1d

```javascript
import Editor from "@hufe921/canvas-editor"
import barcode1DPlugin from "@hufe921/canvas-editor-plugin-barcode1d"

const instance = new Editor()
instance.use(barcode1DPlugin)

instance.executeInsertBarcode1D(
  content: string,
  width: number,
  height: number,
  options?: JsBarcode.Options
)
```

- @hufe921/canvas-editor-plugin-barcode2d

```javascript
import Editor from "@hufe921/canvas-editor"
import barcode2DPlugin from "@hufe921/canvas-editor-plugin-barcode2d"

const instance = new Editor()
instance.use(barcode2DPlugin, options?: IBarcode2DOption)

instance.executeInsertBarcode2D(
  content: string,
  width: number,
  height: number,
  hints?: Map<EncodeHintType, any>
)
```

- @hufe921/canvas-editor-plugin-codeblock

```javascript
import Editor from "@hufe921/canvas-editor"
import codeblockPlugin from "@hufe921/canvas-editor-plugin-codeblock"

const instance = new Editor()
instance.use(codeblockPlugin)

instance.executeInsertCodeblock(content: string)
```

- @hufe921/canvas-editor-plugin-docx
