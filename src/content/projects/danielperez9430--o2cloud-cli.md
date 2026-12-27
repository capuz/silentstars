---
repo: "danielperez9430/o2cloud-cli"
name: "o2cloud-cli"
description: "CLI for O2 Cloud (Telefónica Spain). Manage your cloud storage from the terminal — list, upload, download, delete files and folders with WebView authentication."
readmeQualityOk: true
url: "https://github.com/danielperez9430/o2cloud-cli"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["cli-tool", "cloud", "sync"]
stars: 18
forks: 3
openIssues: 1
closedIssues: 23
watchers: 2
contributors: 4
recentReleases: 8
createdAt: "2026-06-22T15:00:55Z"
lastCommitAt: "2026-12-27T10:37:37Z"
lastReleaseAt: "2026-11-18T11:28:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 53
maintainers: ["danielperez9430", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/dec47a1bf5323ec696acbaa93c212ef2a0d35488dc5677d6a2c1c39cb9ffdc02/danielperez9430/o2cloud-cli"
discussionCount: 3
---

---

## ✨ Features

- 🔐 **Log in** with your phone number and SMS code, in the same login window the O2 Cloud website uses
- 📂 **Browse** folders as a list or a tree, **search** by name, type, size, date or folder, and see what each folder takes up (`du`)
- ⬆️ **Upload** files, whole folders or a folder as a `.zip`. Files over 4 GB go up in parts, and cut uploads resume
- 🔁 **Keep a folder in sync** with `upload-dir --update`, or mirror it with `--delete`, with safety checks
- ⬇️ **Download** a file, a folder or the whole account, resuming where it stopped
- 🗂️ **Organize**: create, move, rename and copy (on the server), delete to the trash, and restore from it or empty it
- 🔗 **Share** files and folders with a public link, and remove it again
- 🖼️ **Photos, videos and music** wherever they are, O2 Cloud's moments and places, and thumbnails
- 🩹 **Fix** files whose extension lies (a HEIC photo named `.jpg`) and JPEGs O2 Cloud rejects
- 🧩 **For scripts and apps**: JSON output for every command (one object, or events as they happen) and stable exit codes

## 📦 Installation

With [Rust](https://rustup.rs) installed:

```bash
cargo install o2cloud-cli
```
