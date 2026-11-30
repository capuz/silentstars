---
repo: "ionic-team/capacitor-file-viewer"
name: "capacitor-file-viewer"
description: "File Viewer plugin for Capacitor ⚡️"
readmeQualityOk: true
url: "https://github.com/ionic-team/capacitor-file-viewer"
language: "Swift"
languages: ["Swift", "JavaScript"]
languagePcts: [33, 21]
stars: 7
forks: 4
openIssues: 1
closedIssues: 4
watchers: 2
contributors: 14
recentReleases: 0
createdAt: "2025-03-24T12:12:14Z"
lastCommitAt: "2026-11-30T19:27:54Z"
lastReleaseAt: "2025-11-17T16:29:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 80
maintainers: ["markemer", "OS-pedrogustavobilro", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/18ebbc1dabc6d47450b16a9cea89cad0a2c9c2debf9d74c3f906d9521077ec20/ionic-team/capacitor-file-viewer"
---

# capacitor-file-viewer

    The FileViewer API provides mechanisms for opening files and previewing media. Not available on web.
    ·
    ·
    ·

## Install

```bash
npm install @capacitor/file-viewer
npx cap sync
```

## Example

```typescript
import { FileViewer } from "@capacitor/file-viewer";

// can use a plugin like @capacitor/filesystem to get the full path to the file
const openDocument = async () => {
  await FileViewer.openDocumentFromLocalPath({
    path: "path/to/file.pdf"
  });
};

// ios-specific
const previewMedia = async () => {
  await FileViewer.previewMediaContentFromUrl({
    path: "https://url_hosting_media/file.mp4"
  });
}
```

## API

Check the plugin's api [here](https://github.com/ionic-team/capacitor-file-viewer/blob/HEAD/packages/capacitor-plugin/README.md).
