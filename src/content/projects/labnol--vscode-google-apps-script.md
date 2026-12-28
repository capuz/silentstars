---
repo: "labnol/vscode-google-apps-script"
name: "vscode-google-apps-script"
description: "Recommended extensions and editor settings for working with Google Apps Script in VS Code."
readmeQualityOk: true
url: "https://github.com/labnol/vscode-google-apps-script"
homepage: "https://marketplace.visualstudio.com/items?itemName=labnol.google-apps-script"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["vscode", "google-apps-script"]
stars: 41
forks: 6
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-11-20T07:37:03Z"
lastCommitAt: "2026-12-28T13:35:51Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 24
maintainers: ["labnol"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b1d1fe09b3bcfd9462cb96ec84c8df61b768f2c0984a99a2fb5efc5434b4779/labnol/vscode-google-apps-script"
---

# Google Apps Script for VS Code

The [Google Apps Script extension](https://marketplace.visualstudio.com/items?itemName=labnol.google-apps-script) adds Apps Script support to Visual Studio Code. It turns on when the folder you open has an `appsscript.json` or `.clasp.json` file, at the top level or one folder down such as `src`, and there is nothing to configure.

## Features

### Autocomplete for Apps Script services

`SpreadsheetApp`, `GmailApp`, `DriveApp` and the other Apps Script services get completions, parameter hints and inline documentation, without an `npm install`. The types come from [@types/google-apps-script](https://www.npmjs.com/package/@types/google-apps-script) and ship inside the extension.

If your project installs its own copy of `@types/google-apps-script`, the extension loads your copy in place of the bundled one.

### Help with the manifest

`appsscript.json` and `.clasp.json` get completions, hover documentation and validation, so a wrong value is underlined as you type.

### Snippets

Type a prefix in a JavaScript file and press `Tab`.
