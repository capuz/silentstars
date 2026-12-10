---
repo: "ash-project/ash_storage"
name: "ash_storage"
description: "Attachment and file management for Ash Framework"
readmeQualityOk: true
url: "https://github.com/ash-project/ash_storage"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [100]
stars: 90
forks: 28
openIssues: 39
closedIssues: 42
watchers: 3
contributors: 21
recentReleases: 0
createdAt: "2026-04-07T04:37:05Z"
lastCommitAt: "2026-12-10T15:51:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 87
undervaluedScore: 35
maintainers: ["bitwalker", "zachdaniel", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/76f599d6db90c36380733b5e50deb62919a99fad49ce7b89141503d4ac765c4a/ash-project/ash_storage"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/ash-framework"]
---

# AshStorage

An [Ash](https://hexdocs.pm/ash) extension for file storage and attachments.

## Installation

Add `ash_storage` to your list of dependencies in `mix.exs`:

```elixir
def deps do
  [
    {:ash_storage, "~> 0.1.0"}
  ]
end
```

## Setup

The [Database](https://github.com/ash-project/ash_storage/blob/HEAD/documentation/topics/database.md) guide lists the tables these
resources make, their deletion rules and the indexes to add.

AshStorage requires three resources: a **blob** resource to store file metadata, an **attachment** resource to link blobs to records, and one or more **host** resources that declare attachments.

### 1. Blob resource

```elixir
defmodule MyApp.StorageBlob do
  use Ash.Resource,
    domain: MyApp.Domain,
    data_layer: AshPostgres.DataLayer,
    extensions: [AshStorage.BlobResource]

  postgres do
    table "storage_blobs"
    repo MyApp.Repo
  end

  blob do
  end

  attributes do
    uuid_primary_key :id
  end
end
```

### 2. Attachment resource

For a single-parent use case with proper foreign keys:
