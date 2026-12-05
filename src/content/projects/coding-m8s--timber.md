---
repo: "Coding-M8s/timber"
name: "timber"
description: "A small CLI for creating, opening, listing, and safely cleaning up Git worktrees."
readmeQualityOk: true
url: "https://github.com/Coding-M8s/timber"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["bun", "cli", "git", "git-worktree", "typescript"]
stars: 5
forks: 0
openIssues: 4
closedIssues: 121
watchers: 1
contributors: 4
recentReleases: 8
createdAt: "2026-10-09T02:35:30Z"
lastCommitAt: "2026-12-05T19:35:20Z"
lastReleaseAt: "2026-12-04T18:54:35Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 62
maintainers: ["RafiPafi1", "Bsebring", "William0Friend"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1411187533/7d818868-3704-4e87-ad5b-ec037d798c40"
---

# Timber

Git worktrees without the bookkeeping.

Work on several Git branches at once, each in its own folder. Timber creates,
opens, lists, rebases, and removes Git worktrees. It can also run setup scripts
and launch your editor or coding assistant.

## Compared with plain `git worktree`

| Task | Plain Git | Timber |
| --- | --- | --- |
| Start a branch in its own folder | `git worktree add -b fix-login-bug ../acme-worktrees/fix-login-bug main` | `timber new "Fix login bug"` |
| See every worktree and its state | `git worktree list`, then `git status` in each folder | `timber ls` |
| Clean up when finished | `git worktree remove ../acme-worktrees/fix-login-bug`, then `git branch -d fix-login-bug` | `timber done fix-login-bug` |

Timber picks the folder and branch name, remembers each branch's base for
rebases and cleanup, and applies the same safety checks every time.

## Quick start

You need Git. Linux x86_64 is the tested platform.
macOS is available in [beta for Apple Silicon and Intel](https://github.com/Coding-M8s/timber/blob/HEAD/docs/releases.md#macos-beta).

On Linux and macOS:
