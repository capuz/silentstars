---
repo: "agentsfleet/agentsfleet"
name: "agentsfleet"
description: "Open-source runtime for AI agents that wake on production events, investigate with your logs, metrics and code, and prepare a fix you approve."
readmeQualityOk: true
url: "https://github.com/agentsfleet/agentsfleet"
homepage: "https://agentsfleet.net"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [72, 25]
topics: ["agents", "autonomous-agents", "nullclaw", "zig", "agentic-ai", "openclaw", "agent-runtime", "rust-api", "rust-lang", "rustlang"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 23
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-04T10:19:29Z"
lastCommitAt: "2026-12-29T11:27:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 76
maintainers: ["indykish"]
openGraphImageUrl: "https://opengraph.githubassets.com/6574c54bfafa329a99f67c02569ecc1ff806ed7839e100937bbb25fa7c459564/agentsfleet/agentsfleet"
discussionCount: 0
---

# `agentsfleet`

`agentsfleet` is an open-source runtime for agents. A message, schedule or app event can start work.
Each **fleet** is one agent with its own chat, instructions and permissions.

In the [release demo](https://agentsfleet.net/#how-it-works), Guffy asks one agent to fix a failed export and another to test the fix.
You can close the dashboard while the work runs and return to the same chat for the results.

## Start a fleet

If you don’t have an account yet, [request access](https://accounts.agentsfleet.net/waitlist).

1. [Open the dashboard](https://app.agentsfleet.net) and choose **New fleet** in your workspace.
2. Keep the default model or [use your own provider](https://docs.agentsfleet.net/fleets/model-providers).
3. Send “Maya will finish the welcome email tomorrow. Who owns the next step?” Your first message creates the fleet.
4. Check that the reply names Maya.
5. Ask “When is it due?” in the same chat.

Try the [full example](https://docs.agentsfleet.net/quickstart).
For recurring work, [set up a GitHub trigger](https://docs.agentsfleet.net/tutorials/github-pr-reviewer) so the fleet reviews new pull requests.
