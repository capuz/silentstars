---
repo: "rbino/build_dot_zig"
name: "build_dot_zig"
description: "A build.zig compiler for Mix"
readmeQualityOk: true
url: "https://github.com/rbino/build_dot_zig"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [100]
stars: 25
forks: 4
openIssues: 5
closedIssues: 8
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2023-02-26T01:28:38Z"
lastCommitAt: "2026-12-12T18:56:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 33
maintainers: ["rbino"]
openGraphImageUrl: "https://opengraph.githubassets.com/041dedf59667f17348ee3593e3c2effe6b8d141d5f12b6ed8a8fcf826dad8624/rbino/build_dot_zig"
---

# A `build.zig` compiler for Mix

This package aims to be similar to [`elixir_make`](https://github.com/elixir-lang/elixir_make) (from
which it takes lots of inspiration) but for projects based on Zig as a build system, instead of
Make.

## Usage

The package can be installed by adding `build_dot_zig` to your list of dependencies in `mix.exs`:

```elixir
def deps do
  [
    {:build_dot_zig, "~> 0.9.0", runtime: false}
  ]
end
```

Still in your `mix.exs` file, you will need to add `:build_dot_zig` to your list of compilers in
`project/0`:

```
compilers: [:build_dot_zig] ++ Mix.compilers(),
```

If you're starting a new C NIF from scratch, you can use the Mix generator to bootstrap it. Run:

```console
mix help build_dot_zig.gen.c_nif
```

to read the documentation of the generator. You can also use the output of the generator as
inspiration to replace an existing build system for a NIF with the Zig build system.

The appropriate `zig` binary will be automatically downloaded and used to run the `build.zig`
builder.

For more information about what you can do with the Zig build system, read the [Zig build system
guide](https://ziglang.org/learn/build-system).
