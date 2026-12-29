---
repo: "baku89/bndr-js"
name: "bndr-js"
description: "A monadic library for composing and filtering various types of user inputs to generate event handling"
readmeQualityOk: true
url: "https://github.com/baku89/bndr-js"
homepage: "https://baku89.github.io/bndr-js/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 50
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2023-05-17T11:51:57Z"
lastCommitAt: "2026-12-29T15:44:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 85
undervaluedScore: 31
maintainers: ["baku89", "controller-plus"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/641897294/732cab44-fc8a-4d85-8a66-00a0be9ad745"
fundingLinks: ["GITHUB:https://github.com/baku89"]
---

**Bndr** is an [RxJS](https://rxjs.dev/)-based library for composing user-input streams from devices such as mice🖱️, styluses🖊️, touch inputs👆, keyboards⌨️, [MIDI](https://developer.mozilla.org/en-US/docs/Web/API/Web_MIDI_API) controllers🎹, and [gamepads](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API)🎮. It provides device sources as plain RxJS Observables, plus a few input-specific operators and combinators that the standard RxJS library doesn't cover. Developed and maintained by [Baku Hashimoto](https://baku89.com).

Potential use cases:

- ⚡️ Associating user inputs with arbitrary triggers for VJing
- 🎨 Introducing manual operations in generative art

## Supported devices

- 👆 Pointer (mouse, stylus, touch) — all `PointerEvent` parameters (pressure, tilt, multi-touch)
- ⌨️ Keyboard
- 🎹 MIDI — notes, control changes, pitch bend, devices plugged in later
- 🎮 Gamepad — vendor-specific button names (JoyCon, PS5, Xbox)

## Install

```sh
npm install bndr-js rxjs
```

`rxjs` is a peer dependency — install it alongside.
