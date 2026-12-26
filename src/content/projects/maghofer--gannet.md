---
repo: "maghofer/gannet"
name: "gannet"
description: "Copies very large files and folders on one PC or directly between PCs on your network, and verifies every file. Resumes after interruptions. For Windows and Linux. Built in Rust with GPUI."
readmeQualityOk: true
url: "https://github.com/maghofer/gannet"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["checksum", "file-copy", "file-transfer", "langchain", "linux", "rust", "windows"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-21T09:57:13Z"
lastCommitAt: "2026-12-26T12:02:05Z"
lastReleaseAt: "2026-12-25T22:32:25Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 50
maintainers: ["maghofer", "maghofer-faa"]
openGraphImageUrl: "https://opengraph.githubassets.com/f09272ceb4a356866cbe6728c23537f58f9331650d9ccf3cc89220660c2b7dc2/maghofer/gannet"
---

gannet copies files and folders on one PC, or directly between PCs on your network,
and checks every file it copies. It is made for large amounts of data: terabytes of
footage, long image sequences, very large single files. It is not a sync tool or a
backup program.

## What it does

- **Verifies every file.** Each file is hashed at the source and again on arrival. It
  gets its real name only when both hashes match.
- **Continues after an interruption.** After a lost connection, a crash or a restart,
  gannet carries on where it stopped, also in the middle of a file.
- **Copies to several targets at once.** The source is read only once, and every target
  is verified by itself. If one is full or unplugged, the others go on.
- **Saves and checks checksum lists.** gannet writes the checksums of a copy to a text
  file that `xxh128sum` can read. **Check files…** (`gannet check`) compares files with
  such a list, and also takes lists from `md5sum`, `sha1sum` and `sha256sum`.
- **Says what is missing.** gannet names the files a copy has to leave out, with the
  reason, and warns about missing frames in image sequences.
