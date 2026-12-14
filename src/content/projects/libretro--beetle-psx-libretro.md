---
repo: "libretro/beetle-psx-libretro"
name: "beetle-psx-libretro"
description: "Standalone port/fork of Mednafen PSX to the Libretro API."
readmeQualityOk: true
url: "https://github.com/libretro/beetle-psx-libretro"
language: "C"
languages: ["C"]
languagePcts: [94]
stars: 356
forks: 165
openIssues: 214
closedIssues: 426
watchers: 39
contributors: 106
recentReleases: 0
createdAt: "2014-12-03T10:32:06Z"
lastCommitAt: "2026-12-14T09:51:44Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 93
undervaluedScore: 37
maintainers: ["LibretroAdmin", "Starlightbotanist"]
openGraphImageUrl: "https://opengraph.githubassets.com/fcd4234b6672c7fa85ce971d51b925aa54b8436fb6f3bae7aa1fecabd9740d37/libretro/beetle-psx-libretro"
---

# Beetle PSX libretro

Beetle PSX is a port/fork of Mednafen's PSX module to the libretro API. Beetle PSX currently runs on Linux, OSX and Windows.

Notable additions in this fork are:
* PBP and CHD file format support, developed by Zapeth;
* Software renderer internal resolution upscaling, implemented by simias;
* An OpenGL 3.3 renderer, developed by simias;
* A Vulkan renderer, developed by TinyTiger;
* PGXP perspective correct texturing and subpixel precision, developed by iCatButler;
* OpenBIOS, allowing the emulator to be used without a BIOS file;
* HD texture replacement caching overhaul (Vulkan renderer), see [HD_TEXTURE_CACHE.md](https://github.com/libretro/beetle-psx-libretro/blob/HEAD/HD_TEXTURE_CACHE.md);
* Page-aligned HD texture dump/replacement, an opt-in mode for static/3D art (Vulkan renderer), see [PAGE_ALIGN.md](https://github.com/libretro/beetle-psx-libretro/blob/HEAD/PAGE_ALIGN.md);
* HD Reduce Palette Range, an opt-in hash of only a texture's used palette entries for better replacement match coverage (Vulkan renderer);
* Video CD playback, including support for the 1 MB SCPH-5903 kernel, see [Video CD](#video-cd-scph-5903);
* Shared Native, 16 bpp and 32 bpp…
