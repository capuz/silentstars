---
repo: "zerosize-audio/k5000rs"
name: "k5000rs"
description: "Kawai k5000r emulator, that runs original OS, with configurable ROM"
readmeQualityOk: true
url: "https://github.com/zerosize-audio/k5000rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-18T16:17:26Z"
lastCommitAt: "2026-12-21T14:38:41Z"
lastReleaseAt: "2026-12-20T08:10:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 50
maintainers: ["ngriaznov"]
openGraphImageUrl: "https://opengraph.githubassets.com/593b4aa2fa2a1727b8e674700d21f76aa5e735ffa2bbd86022af256dfece51be/zerosize-audio/k5000rs"
---

# k5000rs

An emulator of the Kawai K5000W Advanced Additive Synthesizer, written in Rust, and **k5000rs**, an instrument plugin (VST3, CLAP) built on it.

It emulates the hardware, not a modelled substitute. Kawai's own OS v4.03 firmware (`STMATE.SYS`) runs unmodified on emulated silicon:

- the **Fujitsu MB91101 (FR30)** 32-bit RISC CPU that runs the OS, MIDI, SysEx, envelopes and patch management;
- the **Kawai K018-FP** additive ASIC (128 KiB RAM, 256-point Radix-2 IFFT, 64 harmonics × 4-stage envelopes, hardware Morph Mode, 128-band Formant Filter);
- the **Kawai K015-FP (×2)** 32-voice tone generator, resonant 12 dB/oct DCF, DCA and 16-bit PCM sample ROM reader;
- the **Panasonic MN19412A (×3)** bit-banged I2C capture driving the effects, reverb and 7-band graphic EQ rack (bypassable for dry K018/K015 silicon output).

Every edit in the plugin sends real Kawai K5000 SysEx (`F0 40 00 10 00 0A … F7`) into the running FR30 OS. One instance runs at around 16–20× real time on a single Apple Silicon core.
