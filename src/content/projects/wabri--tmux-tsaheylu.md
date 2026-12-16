---
repo: "Wabri/Tmux-tsaheylu"
name: "Tmux-tsaheylu"
description: "A tmux plugin to connect you with tmux"
readmeQualityOk: true
url: "https://github.com/Wabri/Tmux-tsaheylu"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["automate", "bash", "environment", "linux", "shell", "tmux", "tmux-plugins", "tpm"]
stars: 8
forks: 0
openIssues: 3
closedIssues: 22
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-06-28T14:50:12Z"
lastCommitAt: "2026-12-16T14:46:14Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 73
undervaluedScore: 44
maintainers: ["Wabri"]
openGraphImageUrl: "https://opengraph.githubassets.com/10ff09193ac17c9f7c68a76b9e79b52e76e51b3b938b98669b07a7193e57eaa8/Wabri/Tmux-tsaheylu"
---

You can find the explanation of the name in the foot of this readme => <a href="https://github.com/Wabri/Tmux-tsaheylu/tree/main#page_with_curl-the-name">here</a>

## :sparkles: Features

### :rocket: Open Project

In the gif you can see the open_project feature in action:

Those are the steps:

- `prefix`–`W` => open the project selection
- Select a project in the workspaces
- Open a session with the name of project in the correct path

When a project is selected, tsaheylu create, if not already exists, a session with name `workspace/group/project` that we have selected and set the directory of the window with that path.

***Note: after the issue [#41](https://github.com/Wabri/Tmux-tsaheylu/issues/41) all the path containing : will be threated as a non worktree project***

### :rocket: New Project

Those are the steps:

- `prefix`–`N` => open the type the name popup
- Type the name of the project
- Select a workspace (it is possible to create a new one)
- Select a group of the workspace (it is possible to create a new one)

The project newly created have the git initialization already done without any remote.

### :rocket: Clone a project

Those are the steps:
