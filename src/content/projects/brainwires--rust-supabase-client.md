---
repo: "Brainwires/rust-supabase-client"
name: "rust-supabase-client"
description: "Unofficial full featured Supabase Client for Rust"
readmeQualityOk: true
url: "https://github.com/Brainwires/rust-supabase-client"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 17
forks: 4
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-02-11T05:34:20Z"
lastCommitAt: "2026-12-12T21:28:39Z"
lastReleaseAt: "2026-11-04T01:41:24Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 63
maintainers: ["nightness", "lucoski88"]
openGraphImageUrl: "https://opengraph.githubassets.com/5bfaa7c08a0fa0a48a9f59dbbd2e9ea800c3051a3d7ca5d5cb6ef476c492abc8/Brainwires/rust-supabase-client"
---

# supabase-client-sdk (Rust)

> Unofficial: this is a community client, not maintained by Supabase.

A Rust client for [Supabase](https://supabase.com/) with a fluent, Supabase JS-like API. Uses the **PostgREST REST API by default** — no database connection needed. Opt into direct PostgreSQL access via [sqlx](https://github.com/launchbadge/sqlx) with the `direct-sql` feature flag.

## Features

**Query Builder** - Fluent API for SELECT, INSERT, UPDATE, DELETE, and UPSERT
- 20+ filter methods (`eq`, `neq`, `gt`, `lt`, `like`, `ilike`, `in_`, `is`, `is_distinct`, `contains`, `overlaps`, `text_search`, `or_filter`, `not_filter`, ...)
- postgrest-js style `filter(column, operator, value)`, `not(column, operator, value)` and `or_raw("a.eq.1,b.gt.2")`; raw SQL conditions (direct-sql) via `raw_sql_filter`
- Modifiers: `order`, `limit`, `range`, `single`, `count`, `head`, `explain` (plan only by default; `analyze` is opt-in via `ExplainOptions`)
- Count options: `exact`, `planned`, `estimated` via `count_option()`
- Response format overrides: `.csv()` and `.geojson()` (select modifiers; `execute()` returns a `CsvResponse` / `GeoJsonResponse` with the `String` / `Value` payload, HTTP…
