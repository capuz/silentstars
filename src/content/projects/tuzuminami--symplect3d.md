---
repo: "tuzuminami/symplect3d"
name: "symplect3d"
description: "CUDA-independent procedural 3D physics and photoreal CGI rendering engine in Rust (portable CPU + vendor-neutral wgpu), with AI-first architecture and documentation."
readmeQualityOk: true
url: "https://github.com/tuzuminami/symplect3d"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 87
forks: 6
openIssues: 30
closedIssues: 28
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-27T01:39:36Z"
lastCommitAt: "2026-12-29T16:33:52Z"
lastReleaseAt: "2026-12-29T07:01:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 88
undervaluedScore: 33
maintainers: ["tuzuminami"]
openGraphImageUrl: "https://opengraph.githubassets.com/a652063176eb51825d4abd5341e589ba33c205d73bebe0f3e240d731a691d46e/tuzuminami/symplect3d"
---

https://github.com/user-attachments/assets/f676bf66-6932-4edc-9169-6775276110dd

**New here?** Just keep reading, or go straight to [your first picture](#draw-your-first-picture).<br>**Want the details?** The [guide](https://github.com/tuzuminami/symplect3d/blob/HEAD/docs/guide.md) has every command, the math with the code behind it, and the measurements.

## Pick your first command

Run these in a clone of the repository ([how to get one](#draw-your-first-picture)). Pictures go to `out/`.

| You want to | Run |
| --- | --- |
| See how one picture is made, stage by stage | `cargo run --release --example render_stages` |
| Draw a built-in scene as Beauty and Clay | `cargo run --release -- render --scene pole --samples 4 --out out/pole` |
| Watch a water balloon burst | `cargo run --release --example water_balloon -- --scene burst 960 540 4 out/balloon` |
| See a slug and the trail it leaves | `cargo run --release --example garden_slug -- 1 960 540 4 out/slug` |
| Try a lens with depth of field, bloom and HDR files | `cargo run --release --example lens_and_light` |
| Learn how long a render takes on your computer | `cargo run --release -- benchmark` |
