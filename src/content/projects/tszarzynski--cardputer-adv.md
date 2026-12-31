---
repo: "tszarzynski/cardputer-adv"
name: "cardputer-adv"
description: "Async Rust board support for the M5Stack Cardputer ADV (ESP32-S3) on esp-hal: display, keyboard, motion sensor, speaker, microphone, RGB LED, IR, microSD, USB MIDI host and battery. no_std, embassy."
readmeQualityOk: true
url: "https://github.com/tszarzynski/cardputer-adv"
homepage: "https://tszarzynski.github.io/cardputer-adv/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["async", "cardputer", "cardputer-adv", "embassy", "esp-hal", "esp32", "esp32-s3", "m5stack", "no-std", "rust"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-26T18:57:21Z"
lastCommitAt: "2026-12-31T11:23:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 42
maintainers: ["tszarzynski"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6e1b85473f9b947a7d58f4c21953c23b0a22300d199b9d3cc180707d22fa09a/tszarzynski/cardputer-adv"
---

# cardputer-adv

Board support for the [M5Stack Cardputer ADV](https://docs.m5stack.com/en/core/Cardputer-Adv) (ESP32-S3) on [esp-hal](https://github.com/esp-rs/esp-hal) 1.x: async drivers for its screen, keyboard, motion sensor, speaker, microphone and the rest, all but the microSD card tested on the device.

It's for the ADV only. The original Cardputer has no motion sensor, its keyboard is a GPIO matrix with no TCA8418, and its audio is different, so most of this doesn't apply to it.

## Getting started

Install Rust's Xtensa toolchain and the flasher, then try the smallest example, [`examples/hello.rs`](https://github.com/tszarzynski/cardputer-adv/blob/HEAD/examples/hello.rs), which shows what you type:

```sh
cargo install espup espflash
espup install && . ~/export-esp.sh
git clone https://github.com/tszarzynski/cardputer-adv && cd cardputer-adv
cargo run --release --example hello   # with the Cardputer on USB
```

For an app of your own, copy `hello.rs` to `src/main.rs`, with this `Cargo.toml`:
