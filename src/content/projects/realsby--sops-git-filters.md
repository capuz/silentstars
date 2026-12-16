---
repo: "realsby/sops-git-filters"
name: "sops-git-filters"
description: "Transparent git-crypt-style secret encryption for git, powered by SOPS — no false diffs, fail-closed filters, pre-commit guard"
readmeQualityOk: true
url: "https://github.com/realsby/sops-git-filters"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["age", "encryption", "gitops", "kms", "pre-commit", "secrets", "sops", "git-filters"]
stars: 75
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-07-20T10:48:29Z"
lastCommitAt: "2026-12-16T09:08:13Z"
lastReleaseAt: "2026-11-25T13:31:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 39
maintainers: ["realsby"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8f2bc56f76822aba64527d9a7219e9fa0e42b105a3e5baff9636ac2f18b180b/realsby/sops-git-filters"
discussionCount: 1
---

# sops-git-filters

Git clean/smudge filters that encrypt your secrets with [SOPS](https://github.com/getsops/sops), in the style of git-crypt.

Files you list in `.gitattributes` are plaintext in your working tree and SOPS-encrypted in git. You edit `.env` as usual, git stores ciphertext, and `git diff` still shows readable changes.

```
git pull / checkout   →  decrypted automatically   (smudge filter)
git add / commit      →  encrypted automatically   (clean filter)
git diff / log -p     →  shows plaintext changes   (textconv)
git merge / rebase    →  merges the plaintext      (merge driver, opt-in)
git commit            →  guarded by a pre-commit hook that blocks
                         plaintext from ever reaching history
```

The tool is a few small bash scripts, with no daemon, no gpg and no key format of its own. Keys are whatever SOPS supports (age, AWS/GCP/Azure KMS, Vault, PGP), so multi-recipient and break-glass keys come with SOPS.
