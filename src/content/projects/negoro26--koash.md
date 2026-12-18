---
repo: "negoro26/koash"
name: "koash"
description: "A transactional, structured-data shell written in Rust with copy-on-write undo/rollback, in-process builtins, POSIX fallback, LSP code intelligence, and an RPC/ACP server."
readmeQualityOk: true
url: "https://github.com/negoro26/koash"
language: "Rust"
languages: ["Rust"]
languagePcts: [70]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-11-12T20:42:18Z"
lastCommitAt: "2026-12-18T09:54:19Z"
lastReleaseAt: "2026-11-19T23:44:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 53
maintainers: ["negoro26"]
openGraphImageUrl: "https://opengraph.githubassets.com/da8c249fed6eef2985a00269572d2507ee36055b5276458506a284bc04e90be2/negoro26/koash"
---

# koash

`koa` is a shell written in Rust. It runs bash syntax in its own interpreter and never hands a line to bash.

File and table commands such as `ls`, `cat` and `grep` return tables instead of text, builtin file changes can be undone, and a program can drive koa over JSON with sandbox policies. Linux is the supported platform. macOS is untested.

## Install

### Release tarball

Each `v*` tag runs the release workflow. It publishes `koash-vX.Y.Z-TARGET.tar.gz` and a `.sha256` file for `x86_64-unknown-linux-gnu` and `aarch64-unknown-linux-gnu` on the [Releases](https://github.com/negoro26/koash/releases) page. The archive holds `koa`, `README.md` and `LICENSE`. The binary is statically linked and profile-guided (`scripts/pgo.sh`).

```bash
sha256sum -c koash-vX.Y.Z-x86_64-unknown-linux-gnu.tar.gz.sha256
tar -xzf koash-vX.Y.Z-x86_64-unknown-linux-gnu.tar.gz
install -m755 koash-vX.Y.Z-x86_64-unknown-linux-gnu/koa ~/.local/bin/koa
```

### Arch Linux

The `PKGBUILD` in this repository builds the tag that matches its `pkgver`, with the same static link flags, and installs `/usr/bin/koa`. It needs `cargo`.

```bash
makepkg -si
```
