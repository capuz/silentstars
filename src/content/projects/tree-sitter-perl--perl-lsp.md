---
repo: "tree-sitter-perl/perl-lsp"
name: "perl-lsp"
description: "perl-lsp — a fast Perl language server in Rust with cross-file type inference, completion, goto-def, and rename. Built on tree-sitter-perl and tower-lsp."
readmeQualityOk: true
url: "https://github.com/tree-sitter-perl/perl-lsp"
homepage: "https://crates.io/crates/perl-lsp"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["code-completion", "ide", "language-server", "language-server-protocol", "lsp", "neovim", "perl", "perl5", "refactoring", "rust"]
stars: 35
forks: 3
openIssues: 9
closedIssues: 12
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-02-21T18:25:41Z"
lastCommitAt: "2026-12-29T15:07:44Z"
lastReleaseAt: "2026-06-20T19:20:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 49
maintainers: ["claude", "rabbiveesh"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c1aa56729bf49095d0584b5979eb90e2941e4fbaaf5a270abe46a90c4f3c511/tree-sitter-perl/perl-lsp"
---

# perl-lsp

A Perl language server with deep semantic intelligence. Built on [tree-sitter-perl](https://github.com/tree-sitter-perl/tree-sitter-perl) and tower-lsp.

**[Try it in your browser](https://tree-sitter-perl.github.io/perl-lsp/)**: the real server, compiled to WebAssembly, on a small project with Moo, Mojolicious and DBIx::Class. Nothing to install, and what you type stays in the tab.

*Hover infers `$acct` is an `Account` through the imported `make_account()`; goto-def jumps into `Bank.pm`; completion lists the class's methods; renaming the accessor cascades across files. ([demo/](https://github.com/tree-sitter-perl/perl-lsp/blob/HEAD/demo/))*

## Install

```bash
cargo install perl-lsp
```

C/C++ support is **beta** and opt-in at build time — default builds serve Perl
only, and the prebuilt binaries below are Perl-only. To get it, build with the
feature:

```bash
cargo install perl-lsp --features cpp
```
