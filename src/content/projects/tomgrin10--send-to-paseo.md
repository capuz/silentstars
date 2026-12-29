---
repo: "tomgrin10/send-to-paseo"
name: "send-to-paseo"
description: "Start a Paseo agent on the GitHub or Graphite pull request you're looking at."
readmeQualityOk: true
url: "https://github.com/tomgrin10/send-to-paseo"
homepage: "https://paseo.sh/plugins/tomgrin10/send-to-paseo"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [57, 42]
topics: ["chrome-extension", "github", "graphite", "paseo", "paseo-plugin", "pull-requests"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-01T12:35:04Z"
lastCommitAt: "2026-12-29T08:05:12Z"
lastReleaseAt: "2026-09-23T10:07:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 55
maintainers: ["tomgrin10"]
openGraphImageUrl: "https://opengraph.githubassets.com/c105b36c17d91c0eb6c243ea741dd3750506c9727892665450be14b818a159fc/tomgrin10/send-to-paseo"
---

# Send to Paseo

Send instructions from GitHub and Graphite pull requests to your [Paseo](https://paseo.sh) agents.
Choose a workspace, start a new agent or continue with an existing one, and send.

- Reuse an existing workspace or check out the pull request in a new worktree.
- Keep stacked pull requests in the same workspace.
- With [Follow-up](https://github.com/tomgrin10/paseo-follow-up), see which workspace owns the PR and what it needs, and open it in Paseo from the PR page.
  The button itself shows when it's your turn: a word like **Merge ready**, **Asks you** or
  **Conflict** beside the label, a small blue dot while an agent works, nothing while you wait.
- From Slack, too: send a Slack message to an agent from the message's menu, and it answers in the thread
  as you. Optional and off by default; it works without the Chrome extension.
- Send work to your laptop or another connected Paseo machine.
- See where every send went: the agent's chat opens on a card with the PR, your instruction,
  and why it landed in that workspace, and the Send to Paseo screen in Paseo lists recent sends.
