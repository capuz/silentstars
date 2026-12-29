---
repo: "creativevideotips/cvt-magic-mask-boost"
name: "cvt-magic-mask-boost"
description: "Fusion macros for DaVinci Resolve Studio that crop and upscale before Magic Mask for cleaner masks. From Creative Video Tips."
readmeQualityOk: true
url: "https://github.com/creativevideotips/cvt-magic-mask-boost"
homepage: "https://creativevideotips.com"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
stars: 22
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-10-16T20:07:17Z"
lastCommitAt: "2026-12-29T13:49:48Z"
lastReleaseAt: "2026-12-29T13:49:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 69
undervaluedScore: 23
maintainers: ["creativevideotips"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6a0921c1b6fe99d3a57babaed47a92cdf62cc20ea08a7991500161b0089a5b3/creativevideotips/cvt-magic-mask-boost"
---

# CVT Magic Mask Boost

Fusion macros for DaVinci Resolve Studio that give Magic Mask more pixels to
work with. They crop the part of the frame you care about, scale it up, run
Magic Mask on the enlarged crop, then shrink the mask and put it back in its
original place in the full frame.

From [Creative Video Tips](https://creativevideotips.com), created by Chadwick.
Free to use and share. **Not for sale**: please don't sell these macros or
redistribute them for payment.

## Video walkthrough

Watch it on YouTube: [Resolve Magic Mask "Boost" Macro](https://youtu.be/R605dINlNYA)

## How it works

Each Setup macro drops one row of nodes inside a labelled underlay:

```
Image -> In (crop box + upscale) -> Magic Mask -> Out (downscale + place back) -> Saver
```

1. **In:** drag the crop box in the viewer around your subject. The box is
   cropped out and scaled up (Lanczos filter).
2. **Magic Mask:** works on the enlarged crop at stock Resolve settings.
3. **Out:** scales the mask back down (Linear filter), puts it back where the
   crop came from on a full-size frame, and outputs an alpha-only mask.
4. **Saver:** writes the result as an EXR sequence (DWAA, level 45).
