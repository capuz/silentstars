---
repo: "rust-dd/blog"
name: "blog"
description: "Blog engine written in Rust, powered by SurrealDB."
readmeQualityOk: true
url: "https://github.com/rust-dd/blog"
homepage: "https://rust-dd.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["blog", "rust", "surrealdb", "dioxus"]
stars: 18
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-07-02T19:58:42Z"
lastCommitAt: "2026-12-04T19:35:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 56
maintainers: ["dancixx"]
openGraphImageUrl: "https://opengraph.githubassets.com/74c19a66ce39622dadf309c2912f662dcd0ee537c0551dcf157946c958c48616/rust-dd/blog"
discussionCount: 6
---

# Blog

A blog engine written in Rust, powered by Topcoat and SQLite. This project runs [https://rust-dd.com](https://rust-dd.com).

## Stack

- [Topcoat](https://github.com/tokio-rs/topcoat) `0.12` (server-rendered pages, shards for live search and the admin preview, no WebAssembly)
- SQLite (bundled through `rusqlite`), stored on a Railway volume
- TailwindCSS (prebuilt into `assets/tailwind.css`)

## Local Development

### Prerequisites

- [Rust](https://www.rust-lang.org/tools/install) 1.99 or newer
- [Topcoat CLI](https://github.com/tokio-rs/topcoat): `cargo install topcoat-cli --locked`

The database is a single SQLite file at `DATABASE_PATH` (`blog.db` by default). The server creates the schema from `src/data/schema.sql` on startup. While the file has no posts and `SURREAL_HOST` is set, the first start copies the authors and posts from the old SurrealDB.

Run the dev server, which rebuilds, bundles assets and reloads the browser on every change:

```bash
topcoat dev
```

The server listens on `HOST`/`PORT` (`127.0.0.1:3000` by default).

After changing classes, regenerate the stylesheet with the Tailwind v3 standalone CLI, which bundles `@tailwindcss/typography`:
