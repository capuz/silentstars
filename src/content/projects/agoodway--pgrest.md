---
repo: "agoodway/pgrest"
name: "pgrest"
description: "PostgREST/Supabase, but in Elixir/Ecto"
readmeQualityOk: true
url: "https://github.com/agoodway/pgrest"
homepage: "https://pgrest.fly.dev"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [95]
topics: ["ecto", "elixir", "postgrest", "query-builder", "supabase"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-01-19T20:51:50Z"
lastCommitAt: "2026-12-04T19:40:47Z"
lastReleaseAt: "2026-12-01T07:42:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 44
maintainers: ["cpursley"]
openGraphImageUrl: "https://opengraph.githubassets.com/198d70355589579beeafa11fa074b452a934b86dabef17710c283f191cf0df29/agoodway/pgrest"
---

# PgRest

> A PostgREST-compatible REST API powered by Elixir and Ecto, differential-tested against PostgREST v14.

PgRest serves the PostgREST HTTP API that `@supabase/postgrest-js` speaks, from
your own Phoenix or Plug app. Your Ecto schemas are the contract: each request
is parsed into an AST and compiled to one parameterized SQL statement per read,
with your `scope/2` callbacks (tenancy, soft deletes) applied to the root and
every embed. It is a Plug that runs in your BEAM process on your Ecto repo; there
is no sidecar service. Compatibility is measured, not assumed: a differential
suite replays scenarios against a pinned PostgREST.

Requires Elixir 1.19+, PostgreSQL with an Ecto repository and a Plug-based
application.

## Installation

Add `pgrest` to your dependencies in `mix.exs`:

```elixir
def deps do
  [
    {:pgrest, "~> 0.7.0"}
  ]
end
```

Then fetch dependencies:

```bash
mix deps.get
```
