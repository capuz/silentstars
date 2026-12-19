---
repo: "maciejtajber/ComfyUI-StudioLight"
name: "ComfyUI-StudioLight"
description: "3D camera-space 3-point studio lighting rig with shadow raymarching, Kelvin control & Identity Lock for Krea 2 Turbo/Raw + FLUX.1 in ComfyUI."
readmeQualityOk: true
url: "https://github.com/maciejtajber/ComfyUI-StudioLight"
homepage: "https://metamaterial.dev"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["comfyui", "comfyui-custom-nodes", "flux", "generative-ai", "relighting", "studio-lighting", "vfx", "3d-lighting", "krea", "photography"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-10-06T12:58:06Z"
lastCommitAt: "2026-12-19T16:47:31Z"
lastReleaseAt: "2026-12-19T16:26:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 61
maintainers: ["maciejtajber"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1407309300/6a8f257e-f580-4d1d-b7fc-87112bd21bdb"
---

# StudioLight — Design the Light.

**Camera-space key, fill, and rim lights, photographic modifiers, and Kelvin control for existing photographs, finished renders, and generative drafts in ComfyUI.**

---

## Same Subject. Same Prompt. Different Light.

Stop prompt gambling. StudioLight brings real, three-dimensional studio lighting control directly into ComfyUI. 

Instead of typing descriptive text and hoping the diffusion model understands your intent, you position physical lights on C-stands in 3D camera space, choose real photographic modifiers, and shape the shot with calibrated blackbody color temperatures.

StudioLight is a multi-engine lighting system for ComfyUI. It ships dedicated native workflows for **FLUX.1 (including FLUX.1 Krea [dev])** (`workflows/`) and **Krea 2 Raw / Krea 2 Turbo** (`workflows_krea2/`), alongside engine-agnostic custom nodes (`target_engine`: `Flux.1 / SDXL` and `Krea 2`). Additional DiT/VLM model families require explicit conditioning and schedule validation.

https://github.com/user-attachments/assets/f180469f-1071-4baf-a099-5b04e7aa53ca

---
