---
repo: "effessdev/reptclip"
name: "reptclip"
description: "A VS Code extension to paste your project as clean Markdown context into a free Chatbot, and apply the generated diffs in one click."
readmeQualityOk: true
url: "https://github.com/effessdev/reptclip"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 21
forks: 1
openIssues: 4
closedIssues: 11
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-09-22T13:20:00Z"
lastCommitAt: "2026-12-03T02:56:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 40
maintainers: ["effessdev", "ManSio"]
openGraphImageUrl: "https://opengraph.githubassets.com/a15c01d612a93a6598e6f27da4e66b917ccede2493f935016e3925825a127b6d/effessdev/reptclip"
---

# ReptClip

Paste your project as clean Markdown context into any free Chatbot, and execute its read requests or apply its generated diffs in one click!

Watch the video demo below to see it in action (fullscreen recommended):

https://github.com/user-attachments/assets/7511352d-5db7-4e2f-8182-970405924406

## Getting started

Installing the extension adds a **ReptClip** tab to the bottom panel in VS Code. This is where everything happens:

You can move it anywhere you want (like the sidebar), and the ReptClip UI will adapt!

### Step 1: Copy initial context to clipboard

By default, initial context consists of the following sections in this order, all in Markdown:

1. **AI instructions**: For the chatbot.
2. **Project structure**: A list of the relative paths to all un-ignored files along with a raw line count.

Click the "Initial Context" button to copy it to your clipboard.

### Step 2: Paste the initial context into your chatbot, type the prompt, and hit Send

The chatbot will give you a single code block, and ask you to copy that block and click the "Execute Block" button.
