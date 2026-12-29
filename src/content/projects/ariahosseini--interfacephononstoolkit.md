---
repo: "ariahosseini/InterfacePhononsToolkit"
name: "InterfacePhononsToolkit"
description: "Interfacial heat conductance"
readmeQualityOk: true
url: "https://github.com/ariahosseini/InterfacePhononsToolkit"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "Python"]
languagePcts: [52, 48]
stars: 14
forks: 6
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2020-01-16T03:44:46Z"
lastCommitAt: "2026-12-29T22:51:47Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 57
maintainers: ["claude", "ariahosseini"]
openGraphImageUrl: "https://opengraph.githubassets.com/96c996fb6076454ae2c0d48482b46ed01aefdf78ce72050238efbbb8dff0d688/ariahosseini/InterfacePhononsToolkit"
---

# InterfacePhononsToolkit

Python tools for phonons that meet an interface or a pore. The toolkit has three parts:

| Part | What it computes | Modules in `util` |
| --- | --- | --- |
| [Ray tracing](#ray-tracing) | Heat current autocorrelation (HCACF) and thermal conductivity of a gray phonon gas between rows of pores, by Monte Carlo sampling at equilibrium | `phonon_ensemble`, `pore_ray_tracing`, `phonon_spectrum`, `ray_tracing`, `scattering_limits`, `hcacf_analysis`, `autocorrelation_func` |
| [Phonon wavepackets](#phonon-wavepackets) | Vibrational modes from a hessian, their participation ratio, Gaussian wavepackets in one or three dimensions with positions and velocities for LAMMPS, transmission spectra, scattering by holes, and the thermal resistance of an interface | `dynam`, `wavepacket_3d`, `hole_scattering`, `transmission`, `interface_conductance`, `participation_ratio`, `lammps_io` |
| [Interface mismatch models](#interface-mismatch-models) | Transmission across a planar interface, acoustic and diffuse | `mismatch_models` |
