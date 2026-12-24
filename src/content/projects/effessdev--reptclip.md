---
repo: "effessdev/reptclip"
name: "reptclip"
description: "A VS Code extension that turns any free chatbot into an AI agent without API keys or subscriptions."
readmeQualityOk: true
url: "https://github.com/effessdev/reptclip"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
stars: 27
forks: 6
openIssues: 4
closedIssues: 14
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2026-09-22T13:20:00Z"
lastCommitAt: "2026-12-24T10:45:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 41
maintainers: ["effessdev", "ManSio"]
openGraphImageUrl: "https://opengraph.githubassets.com/4371bf01563da0c1c8e4b4ed24382f55aaf9f5a02536a7c503df9a7583fd7512/effessdev/reptclip"
---

# <img width="32" height="32" alt="ReptClip icon" src="https://github.com/user-attachments/assets/d41b89fc-0330-4b28-8178-3f1bcacb2c11" /> ReptClip

Paste your project as clean Markdown context into any free Chatbot, and let ReptClip watch for read requests or apply generated edits.

# Getting started

Installing the extension adds a **ReptClip** tab to the bottom panel in VS Code.

## Step 1: Click the "Initial Context" button

This copies the initial context to the clipboard, and automatically starts watching the clipboard. By default, the initial context contains:

1. **AI instructions**: Rules the chatbot must follow.
2. **Project structure**: The project root directory name and relative file paths.

## Step 2: Paste it into your chatbot, type the prompt, and hit Send

The chatbot will give you a single code block.

## Step 3: Run the code block

There are two types of blocks:

1. **Read Blocks (starts with `block-type: read`)**: Reads files fully or partially, outline files, and perform searches.
2. **Write Blocks (starts with `block-type: write`)**: To Edit, create, delete, move, or rename files.
