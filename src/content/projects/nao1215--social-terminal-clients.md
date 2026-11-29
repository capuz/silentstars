---
repo: "nao1215/social-terminal-clients"
name: "social-terminal-clients"
description: "Unofficial terminal clients for Bluesky (bsky), Misskey (msky), Mastodon (mstdn) and Nostr (nstr): full-screen clients and commands that show pictures and videos in the terminal (kitty graphics, sixel, iTerm2)."
readmeQualityOk: true
url: "https://github.com/nao1215/social-terminal-clients"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["atproto", "bluesky", "bluesky-client", "cli", "iterm2", "kitty-graphics", "ratatui", "rust", "sixel", "terminal"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 29
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-22T07:34:13Z"
lastCommitAt: "2026-11-29T12:26:37Z"
lastReleaseAt: "2026-09-24T05:29:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 61
maintainers: ["nao1215"]
openGraphImageUrl: "https://opengraph.githubassets.com/38da8a5553fe83dedb1ca498d993f02e05d489dbe18f160692420a5760f9238e/nao1215/social-terminal-clients"
fundingLinks: ["GITHUB:https://github.com/nao1215"]
---

# social-terminal-clients

Unofficial [Bluesky](https://bsky.app), [Misskey](https://misskey-hub.net), [Mastodon](https://joinmastodon.org) and [Nostr](https://nostr.com) clients for the terminal: `bsky`, `msky`, `mstdn` and `nstr`. Each opens a full-screen client that draws pictures and videos in the terminal, and has commands for scripts.

| Client | Crate | Version | Downloads |
|---|---|---|---|
| bsky | `bluesky-terminal-client` | [](https://crates.io/crates/bluesky-terminal-client) |   |
| msky | `misskey-terminal-client` | [](https://crates.io/crates/misskey-terminal-client) |   |
| mstdn | `mastodon-terminal-client` | [](https://crates.io/crates/mastodon-terminal-client) |   |
| nstr | `nostr-terminal-client` | [](https://crates.io/crates/nostr-terminal-client) |   |

GitHub download counts include releases from the earlier Bluesky and Misskey repositories.

## Install

With Homebrew:

```sh
brew install nao1215/tap/bsky nao1215/tap/msky nao1215/tap/mstdn nao1215/tap/nstr
```

With Cargo:

```sh
cargo install --locked bluesky-terminal-client misskey-terminal-client mastodon-terminal-client nostr-terminal-client
```

With cargo-binstall, which fetches a release binary:
