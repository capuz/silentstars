---
repo: "jendave/token-note-hover"
name: "token-note-hover"
description: "FoundryVTT module: Displays the contents of the note of the hovered token"
readmeQualityOk: true
url: "https://github.com/jendave/token-note-hover"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
stars: 6
forks: 5
openIssues: 1
closedIssues: 23
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2024-01-16T06:08:05Z"
lastCommitAt: "2026-12-10T18:48:25Z"
lastReleaseAt: "2024-06-22T03:41:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 82
undervaluedScore: 56
maintainers: ["jendave", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e27c85a9b0585373bad5b347ac10a76d47ffdbb0375a03ebc94e14b26ba9d68/jendave/token-note-hover"
---

# Token Note Hover

## Features and Notes

The `Token Note Hover` module displays the note of a hovered-over token in a tooltip. Links, images and scrolling in the tooltip are supported.

The tooltip will not display if the note is empty or while the token is being dragged.

## FoundryVTT Compatibility

* [Token Note Hover](https://foundryvtt.com/packages/token-note-hover) 3.0.0 and above only run on [FoundryVTT v13](https://foundryvtt.com/releases/13.341) and above.
* [Token Note Hover](https://foundryvtt.com/packages/token-note-hover) 2.1.17 and below only run on [FoundryVTT v12](https://foundryvtt.com/releases/12.331).

## System Support

[Token Note Hover](https://foundryvtt.com/packages/token-note-hover) 4.0.0 and above supports both [API Hooks](#token-note-hover-api) and [Direct System Support](#directly-supported-systems) to enable the hovered-over tooltip display.

### Token Note Hover API

The Token Note Hover API provides a hook to display custom content. This allows systems and modules to inject content into the tooltip.

#### Hook tokenNoteHover.createContent

```javascript
tokenNoteHover.createContent(
        actor,
        displayImages,
        contentMap)
```
