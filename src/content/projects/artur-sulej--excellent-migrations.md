---
repo: "Artur-Sulej/excellent_migrations"
name: "excellent_migrations"
description: "An Elixir tool for checking safety of database migrations."
readmeQualityOk: true
url: "https://github.com/Artur-Sulej/excellent_migrations"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [100]
topics: ["elixir", "static-analysis", "code-analysis", "credo", "ecto", "migrations", "ast"]
stars: 304
forks: 45
openIssues: 0
closedIssues: 23
watchers: 6
contributors: 21
recentReleases: 0
createdAt: "2019-08-29T19:55:46Z"
lastCommitAt: "2026-12-29T14:37:42Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 39
maintainers: ["Artur-Sulej", "ftes", "eduardperreca"]
openGraphImageUrl: "https://opengraph.githubassets.com/efff79e3919b177757c87c25263e8ad81cfdd376e05137d332929f25c09d36f3/Artur-Sulej/excellent_migrations"
discussionCount: 0
---

# Excellent Migrations

Detect potentially dangerous or destructive operations in your database migrations.

## Installation

The package can be installed by adding `:excellent_migrations` to your list of dependencies
in `mix.exs`:

```elixir
def deps do
  [
    {:excellent_migrations, "~> 0.2", only: [:dev, :test], runtime: false}
  ]
end
```

## Documentation

Documentation is available on [Hexdocs](https://hexdocs.pm/excellent_migrations/).

## How It Works

This tool analyzes code (AST) of migration files. You don't have to edit or include any additional
code in your migration files, except for occasionally adding a config comment
for [assuring safety](#assuring-safety).

## How to use it

There are multiple ways to integrate with Excellent Migrations.

### Credo check

Excellent Migrations provide custom, ready-to-use check for [Credo](https://github.com/rrrene/credo).

Add `ExcellentMigrations.CredoCheck.MigrationsSafety` and include your migrations folder in your
`.credo.exs` file:
