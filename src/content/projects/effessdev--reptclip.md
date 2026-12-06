---
repo: "effessdev/reptclip"
name: "reptclip"
description: "A VS Code extension to paste your project as clean Markdown context into a free Chatbot, and apply the generated diffs in one click."
readmeQualityOk: true
url: "https://github.com/effessdev/reptclip"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
stars: 25
forks: 2
openIssues: 4
closedIssues: 14
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-09-22T13:20:00Z"
lastCommitAt: "2026-12-06T12:21:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 39
maintainers: ["effessdev", "ManSio", "nyaomaru"]
openGraphImageUrl: "https://opengraph.githubassets.com/4afc9ab06eb17d73fe9e534015b87fd74ccd4465bcc7207eb48b9ccabc288631/effessdev/reptclip"
---

# ReptClip

Paste your project as clean Markdown context into any free Chatbot, and execute its read requests or apply its generated diffs in one click!

## Getting started

Installing the extension adds a **ReptClip** tab to the bottom panel in VS Code.

### Step 1: Click the "Initial Context" button

This copies the initial context to the clipboard. By default, it contains:

1. **AI instructions**: Rules the chatbot must follow.
2. **Project info**: Basic information about your project.

### Step 2: Paste it into your chatbot, type the prompt, and hit Send

The chatbot will give you a single code block, and ask you to copy that block and click the "Execute Block" button.

### Step 3: Execute the response

Copy the code block, and click **Execute Block**. There are two types of blocks:

1. **Read Blocks (starts with `block-type: read`)**: Reads files fully or partially and perform searches.
2. **Edit Blocks (starts with `block-type: write`)**: To Edit, create, delete, move, or rename files.
