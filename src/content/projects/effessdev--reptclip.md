---
repo: "effessdev/reptclip"
name: "reptclip"
description: "A VS Code extension to paste your project as clean Markdown context into free Chatbots and execute the generated output."
readmeQualityOk: true
url: "https://github.com/effessdev/reptclip"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 27
forks: 4
openIssues: 4
closedIssues: 14
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-09-22T13:20:00Z"
lastCommitAt: "2026-12-17T11:25:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 40
maintainers: ["effessdev", "ManSio", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/86f1df4002945066949f8242e4b719c786fddb55188c3b1a20f0148e609242a7/effessdev/reptclip"
---

# <img width="32" height="32" alt="ReptClip icon" src="https://github.com/user-attachments/assets/d41b89fc-0330-4b28-8178-3f1bcacb2c11" /> ReptClip

Paste your project as clean Markdown context into any free Chatbot, and execute its read requests or apply its generated diffs in one click!

## Getting started

Installing the extension adds a **ReptClip** tab to the bottom panel in VS Code.

### Step 1: Click the "Initial Context" button

This copies the initial context to the clipboard. By default, it contains:

1. **AI instructions**: Rules the chatbot must follow.
2. **Project struct**: The project root directory name and relative file paths.

### Step 2: Paste it into your chatbot, type the prompt, and hit Send

The chatbot will give you a single code block, and ask you to copy that block and click the "Execute Block" button.

### Step 3: Execute the response

Copy the code block, and click **Execute Block**. There are two types of blocks:

1. **Read Blocks (starts with `block-type: read`)**: Reads files fully or partially and perform searches.
2. **Write Blocks (starts with `block-type: write`)**: To Edit, create, delete, move, or rename files.
