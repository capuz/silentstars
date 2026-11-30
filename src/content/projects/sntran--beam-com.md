---
repo: "sntran/BEAM.com"
name: "BEAM.com"
description: "Erlang/OTP 29 and Elixir 1.20 in one executable file. The same file runs on Linux, macOS, Windows, FreeBSD, NetBSD and OpenBSD, on x86_64 and aarch64, and also WASM"
readmeQualityOk: true
url: "https://github.com/sntran/BEAM.com"
homepage: "https://sntran.github.io/BEAM.com/"
language: "C"
languages: ["C", "Erlang"]
languagePcts: [27, 23]
topics: ["cosmopolitan", "deno-deploy", "elixir", "erlang", "erlang-otp", "phoenix-framework", "phoenix-liveview", "wasm", "workers", "beam"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 22
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-25T20:48:24Z"
lastCommitAt: "2026-11-30T14:12:45Z"
lastReleaseAt: "2026-11-08T03:45:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 67
maintainers: ["sntran"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f6b797b41c7d5991e651c74224d7c279d97b67746f47257d524d1ca678be905/sntran/BEAM.com"
---

# BEAM.com

Erlang/OTP 29 and Elixir 1.20 in one executable file. The same file runs
on Linux, macOS, Windows, FreeBSD, NetBSD and OpenBSD, on x86_64 and
aarch64.

`beam.com` is the Erlang runtime system (ERTS, with the JIT) as one
[Actually Portable Executable](https://justine.lol/ape.html), made with
[Cosmopolitan Libc](https://github.com/jart/cosmopolitan). The file is
also a zip file: the OTP applications, Elixir and your program are in
it, and they run from there. Nothing is installed, and nothing is
extracted.

With `beam.com` you can:

- **Run and build programs** with no Erlang or Elixir on the computer: a
  `.erl` or `.ex` file, or a rebar3 or Mix project with Hex packages.
  `beam.com INPUT -o OUTPUT` makes one executable that runs on all these
  systems.
- **Use Elixir and its tools** from one file: `mix.com`, `iex.com`,
  `elixir.com`. A Phoenix app with SQLite and `phx.gen.auth` runs from
  its source, with no C compiler.
- **Run the same file on Cloudflare Workers, Deno Deploy or a web page**:
  the `app.com` of `beam.com INPUT -o app.com` also runs there, with a
  second runtime: ERTS compiled to WebAssembly, in the npm package
  `beam.com`.
