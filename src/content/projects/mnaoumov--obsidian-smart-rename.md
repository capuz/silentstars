---
repo: "mnaoumov/obsidian-smart-rename"
name: "obsidian-smart-rename"
description: "Renames notes keeping previous title in existing links."
readmeQualityOk: true
url: "https://github.com/mnaoumov/obsidian-smart-rename"
homepage: "https://mnaoumov.dev/obsidian-smart-rename/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["obsidian", "obsidian-md", "obsidian-plugin"]
stars: 50
forks: 2
openIssues: 0
closedIssues: 14
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2023-03-19T23:27:05Z"
lastCommitAt: "2026-12-10T15:50:36Z"
lastReleaseAt: "2024-12-25T23:50:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 56
maintainers: ["mnaoumov"]
openGraphImageUrl: "https://opengraph.githubassets.com/b87af1fa049d349629b1c606150886385b1f51754da814401aaf8553533446c2/mnaoumov/obsidian-smart-rename"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/mnaoumov"]
discussionCount: 1
---

# Smart Rename

Rename a note and keep every link to it reading the old title, so `[[Old title]]` becomes `[[New title|Old title]]`.

- Links keep the words your reader sees: the note is renamed, the sentence that links to it is not.
- The old title becomes an alias, so search and new links still find the note by it.
- Rename a note from a link to it, without opening the note.
- Obsidian's own renames ask whether to update the note's title and first heading too.

## Quick start

1. Install the plugin from [the official Community Plugins repository](https://community.obsidian.md/plugins/smart-rename) and enable it.
2. Open a note that other notes link to, and run `Smart Rename: Invoke` from the command palette, or pick **Smart rename** in the note's file menu.
3. Type the new title and press Enter: every link now points at the new name and still reads the old title.

The documentation is an interactive demo vault, with notes ready to rename and links ready to watch. You can open it by:
