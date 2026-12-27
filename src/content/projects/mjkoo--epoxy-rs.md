---
repo: "mjkoo/epoxy-rs"
name: "epoxy-rs"
description: "Rust bindings for libepoxy, an OpenGL function pointer manager."
readmeQualityOk: true
url: "https://github.com/mjkoo/epoxy-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 9
forks: 5
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 8
recentReleases: 1
createdAt: "2015-11-03T21:47:14Z"
lastCommitAt: "2026-12-27T07:44:19Z"
lastReleaseAt: "2026-12-27T04:08:37Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 95
undervaluedScore: 58
maintainers: ["mjkoo", "github-actions[bot]", "lattice0"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac7a5ff46c0e6d9ab81fa69b6b8078cec96a48f2bb1199bdd6ca9643c31ba1b3/mjkoo/epoxy-rs"
---

# epoxy-rs

Rust bindings for `libepoxy`, an OpenGL function pointer manager.

Bindings generated using a custom generator for the `gl_generator` crate.

## Why would I use this over the `gl` crate?

You probably shouldn't, `gl` does the same type of function pointer management
but requires a `get_proc_address` or similar kind of function to locate the
needed function pointers. This isn't a problem when using a library such as
`glutin` for window management, but is a problem when interacting with a Gdk
`GdkGLContext`. Using `gl` together with `epoxy` with the default generators
causes issues, as both libraries attempt to lazily resolve symbols and cache
function pointer values.

This crate is mainly useful for using OpenGL functions to draw to a `GtkGLArea`
together with the `gtk` crate. Gdk uses epoxy in the background to set up an
OpenGL context for you, but doesn't provide an easy way to locate the proper
OpenGL functions after initialization. This crate attempts to address this
issue.

## Using the bindings

Load the functions once, before the first GL call:

```rust
epoxy::load();
```
