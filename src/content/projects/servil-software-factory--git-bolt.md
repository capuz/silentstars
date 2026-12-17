---
repo: "servil-software-factory/git-bolt"
name: "git-bolt"
description: "Transparent overlay that stamps every Git commit with a 256-bit BLAKE3 hash of its full tree and prior history via native hooks, plus digest-bound tags — stock Git and collaborators work as before."
readmeQualityOk: true
url: "https://github.com/servil-software-factory/git-bolt"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
stars: 155
forks: 15
openIssues: 5
closedIssues: 35
watchers: 0
contributors: 11
recentReleases: 8
createdAt: "2026-11-28T17:14:09Z"
lastCommitAt: "2026-12-17T22:49:26Z"
lastReleaseAt: "2026-12-16T18:56:26Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 34
maintainers: ["johnservil", "vinibarbosabr", "erenyegit"]
openGraphImageUrl: "https://opengraph.githubassets.com/18f09d663d6db31280b8c8ba713a82d2ff425aeee83748ae2d6a96c09b62bba3/servil-software-factory/git-bolt"
---

# git-bolt

A file can keep its name and change its contents. Git is built to notice: it names every commit, folder, and file by a hash of its contents, the "SHA" you see in `git log`. Most repositories use SHA-1 for this, and SHA-1 has known collision techniques: ways to craft two different files with the same SHA-1. Modern Git answers them with SHA1DC, a SHA-1 that detects those known techniques. So swapping a file silently under an unchanged Git ID would take a collision technique that gets past SHA1DC or, one day, a break in SHA-256, the hash in Git's newer format.

`git-bolt` adds a second, independent hash, so you never have to bet that any single hash or collision detector will hold up forever. It remembers a 256-bit BLAKE3 digest of everything you have seen, and it checks each fetch against that memory. It can also put that digest where it will last and travel: in a tag name, a release URL, a lockfile, a commit.

## Protect yourself in 30 seconds

On **Git 2.54 or later**, run these two commands once:

```sh
cargo install git-bolt --locked
git bolt enable
```
