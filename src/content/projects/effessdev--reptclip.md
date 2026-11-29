---
repo: "effessdev/reptclip"
name: "reptclip"
description: "A VS Code extension to paste your project as clean Markdown context into a free Chatbot, and apply the generated diffs in one click."
readmeQualityOk: true
url: "https://github.com/effessdev/reptclip"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
stars: 20
forks: 1
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-09-22T13:20:00Z"
lastCommitAt: "2026-11-29T12:26:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 44
maintainers: ["effessdev", "ManSio"]
openGraphImageUrl: "https://opengraph.githubassets.com/66d20910e6faa81e7ec88698e26826a002e0fd50683ddd8b8a0ff3339368b2e0/effessdev/reptclip"
---

# ReptClip

Paste your project as clean Markdown context into any free Chatbot, and apply the generated diffs in one click!

Watch the video demo below to see it in action (fullscreen recommended):

https://github.com/user-attachments/assets/7511352d-5db7-4e2f-8182-970405924406

## Getting started

Installing the extension adds a **ReptClip** tab to the bottom panel in VS Code. This is where everything happens:

You can move it anywhere you want (like the sidebar), and the ReptClip UI will adapt!

### Step 1: Copy context to clipboard

By default, the context consists of the following sections in this order, all in Markdown:

1. **Project structure**: A list of the relative paths to all un-ignored files along with a raw line count.
2. **AI instructions**: For the chatbot.
3. **Files**: The files you attached.
4. **Prompt**: An empty `# Prompt\n\n` section to put your prompt.
