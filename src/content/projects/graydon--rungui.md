---
repo: "graydon/rungui"
name: "rungui"
description: "rust unified native gui"
readmeQualityOk: true
url: "https://github.com/graydon/rungui"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 18
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-03T05:03:44Z"
lastCommitAt: "2026-12-25T03:52:24Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 46
maintainers: ["graydon", "mwcampbell"]
openGraphImageUrl: "https://opengraph.githubassets.com/64ba1ea6a35b77cdc6ef7db5d0f919d1c49af24fb2f394aad1a62ae0b68131e8/graydon/rungui"
---

# rungui — Rust Unified Native GUI

## LLM notice

This repository is written by an LLM.

If LLM code is a no-go for you, close the tab and move on.

I believe it's basically okay and have lightly reviewed, tested and fuzzed it a
fair bit. But, you know, LLM code. Caveat emptor.

## Overview

Rungui is a small (16kloc) portable desktop GUI library built as a wrapper over
GTK3 (Linux), Win32 (Windows) and Cocoa (macOS). It has no other Rust
dependencies and builds in seconds. The style is old-fashioned stateful objects
with callbacks. There are no advanced Rust features used, just `Copy` integer
IDs for object handles that go inert when the underlying native object is
destroyed or used out of valid context.

## Quickstart

```rust
use rungui::*;

fn main() {
    let app = App::new("hello").expect("init");
    let win = Window::new("Hello, rungui");
    let col = VBox::new(win);
    let label = Label::new(col, "Hello, wörld!");
    let name = TextInput::new(col);
    let button = Button::new(col, "Greet");
    button.on_click(move || label.set_text(&format!("Hello, {}!", name.text())));
    win.show();
    app.run();
}
```
