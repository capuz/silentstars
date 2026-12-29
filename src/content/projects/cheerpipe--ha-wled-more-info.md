---
repo: "Cheerpipe/ha-wled-more-info"
name: "ha-wled-more-info"
description: "Home Assistant integration with a native-looking more-info card for WLED lights: secondary color, palette previews, effects and presets, through Home Assistant."
readmeQualityOk: true
url: "https://github.com/Cheerpipe/ha-wled-more-info"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
topics: ["hacs", "hacs-integration", "home-assistant", "homeassistant-custom-component", "lovelace", "wled"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 9
createdAt: "2026-10-18T13:21:02Z"
lastCommitAt: "2026-12-29T11:27:58Z"
lastReleaseAt: "2026-12-29T11:29:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 73
undervaluedScore: 34
maintainers: ["Cheerpipe"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7970dca8130d8128f4053cc936cb0c265ab7ae2be07857ea17547d69c41e3c4/Cheerpipe/ha-wled-more-info"
---

# WLED More-Info

A Home Assistant integration with a **more-info card for
[WLED](https://kno.wled.ge/) lights**: the native light more-info (same header,
brightness slider, color wheel, color temperature and button bar), plus what
Home Assistant's WLED integration doesn't show:

- the **secondary color** (and the tertiary one, when the effect uses it),
- the **palettes with their previews**, like in WLED's own interface,
- the **sliders and options of the current effect**, with WLED's own names
  ("Duty cycle", "Clouds", "Cozy"…), only the ones the effect uses,
- a **searchable effect list grouped like WLED's** (strip, matrix, strip on
  matrix, audio reactive, uses the palette) and the **presets** in the same
  kind of list.

**It replaces the more-info of every WLED light in Home Assistant**: open a
WLED light from any dashboard, the search, the history or the app, and Home
Assistant's own more-info dialog shows the WLED controls. No card to add.
**Light groups** made of WLED segments get it too, and change all their members
at once.
