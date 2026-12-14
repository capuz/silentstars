---
repo: "nekorg/pawbar"
name: "pawbar"
description: "The status bar that purrs. A kitten-panel based desktop panel."
readmeQualityOk: true
url: "https://github.com/nekorg/pawbar"
homepage: "https://pawbar.codelif.in"
language: "Go"
languages: ["Go"]
languagePcts: [96]
stars: 119
forks: 7
openIssues: 7
closedIssues: 3
watchers: 4
contributors: 6
recentReleases: 0
createdAt: "2025-03-22T16:20:18Z"
lastCommitAt: "2026-12-14T10:05:15Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 41
maintainers: ["codelif"]
openGraphImageUrl: "https://opengraph.githubassets.com/01effaf64f88a0ce56372d79420d3ed563823179bd2aa8b754fc73eef82cec64/nekorg/pawbar"
---

pawbar is a status bar where every goddamn surface is a kitty window. bar?
kitty. tray menu? kitty. calendar? kitty. tooltip? you already know.

turns out a terminal is a perfectly good GUI toolkit once you stop asking it to
pretend it's a VT100.

this is a whole config. every module ships sane defaults, so you only write
what you want different:

```yaml
left:
  - ws
  - window
middle:
  - clock:
      format: "{time:%a %H:%M}"
      states:
        hover: { format: "{time:%a %H:%M:%S}" }
right:
  - volume:
      effects: ripple
  - battery
```

save it and the bar reloads. the rest is in the
[docs](https://pawbar.codelif.in/docs/getting-started).

## install

### requirements

* (build) go 1.27.4+, make, a C compiler, cargo. yes there's rust in here. no i won't
  apologize.
* (runtime) kitty 0.42.2+, 0.49+ for shaders
* (runtime) harfbuzz, freetype, fontconfig. if you don't have these, how are you
  reading this
* (optional) `slangc` for shaders, `i2c-dev` for DDC brightness, and whatever
  daemon your modules poke (upower, networkmanager, bluez, pipewire, ...)
