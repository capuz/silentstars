---
repo: "splotlabs/splot"
name: "splot"
description: "splot: the complete AV2 toolkit. An encoder, a decoder and a validator for the next-generation video codec. One binary, safe Rust."
readmeQualityOk: true
url: "https://github.com/splotlabs/splot"
homepage: "https://splotlabs.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["av2", "decoder", "encoder", "rust", "validator", "video-codec"]
stars: 7
forks: 0
openIssues: 17
closedIssues: 265
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-06-06T06:47:58Z"
lastCommitAt: "2026-12-29T05:32:37Z"
lastReleaseAt: "2026-12-17T13:55:30Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 67
maintainers: ["bartekplus", "splotlabs-release-automation[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4840c1cf165a8f828f6f543735c72ec1001b6e6ddd89e6eda73ea7a7268b9c64/splotlabs/splot"
---

An encoder, a decoder and a validator for the next-generation video codec.<br>
  One binary. Safe Rust. Built from the spec.

---

## Three commands. Your first AV2 video.

```bash
splot encode clip.y4m -o clip.ivf      # make it
splot validate clip.ivf                # prove it
splot decode clip.ivf -o - | ffplay -  # watch it
```

That is the whole loop: from raw video to a conformant AV2 stream and back to
your screen.

## Watch. Instantly.

Decode to Y4M on standard output and pipe it into any player that reads Y4M.
No temporary files.

```bash
splot decode -o - movie.ivf | ffplay -i -
```

The decoder uses every core by default. 10-bit, 4:2:2 and 4:4:4 streams play
the same way. To send the video to a different tool, change the pipe:

```bash
splot decode -o - movie.ivf | ffmpeg -i - movie.mp4
splot decode -o - movie.ivf | mpv -
```

## Encode. Beautifully.

Give it a Y4M file, or `-` for standard input. Get an AV2 IVF file.

```bash
splot encode input.y4m -o output.ivf
```

The first six rows are modes. Choose one: two modes together are an error.
