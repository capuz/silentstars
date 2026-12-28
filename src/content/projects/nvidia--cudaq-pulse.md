---
repo: "NVIDIA/cudaq-pulse"
name: "cudaq-pulse"
description: "CUDA-Q Pulse: pulse-level quantum control for the NVIDIA CUDA-Q platform. Write, calibrate and schedule quantum control pulses in Python, compiled with MLIR."
readmeQualityOk: true
url: "https://github.com/NVIDIA/cudaq-pulse"
homepage: "https://nvidia.github.io/cudaq-pulse/"
language: "Python"
languages: ["Python"]
languagePcts: [75]
topics: ["compiler", "cuda-quantum", "mlir", "pulse", "python", "quantum-computing", "quantum-control", "nvidia", "nvidia-cuda", "nvidia-gpu"]
stars: 32
forks: 109
openIssues: 27
closedIssues: 411
watchers: 1
contributors: 104
recentReleases: 2
createdAt: "2026-10-12T18:47:18Z"
lastCommitAt: "2026-12-28T13:56:27Z"
lastReleaseAt: "2026-11-13T23:01:29Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 58
maintainers: ["anthony-santana", "fedonman", "rasidi3112"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1416004384/a6b09e75-d1a0-4cad-868d-fe5510a5ca52"
discussionCount: 1
---

alt="CUDA-Q Pulse: a Python pulse kernel above a timeline of drive, readout and GPU lanes. As the kernel describes it, a readout result goes to a decoder on a GPU over NVQLink within a latency budget, and the answer conditions the next drive pulse. What Runs Today says which parts of this run." width="100%">

# CUDA-Q Pulse

**Program quantum processors at the pulse level, in Python.** Pulses, their
timing and the real-time decisions between them are one program, compiled to
an open MLIR dialect any controller can target.

```bash
pip install cudaq-pulse
```

## Get started in 2 minutes

```python
import cudaq_pulse as pulse

@pulse.kernel
def rabi(qudit, amplitude: float):
    flip = gaussian(duration=32 * pulse.ns, amplitude=amplitude, sigma=8 * pulse.ns)
    drive(get_drive_line(qudit), flip)

qubit = pulse.quantum_system("transmon_surface17").qudits[0]
print("length:", rabi.lower(qubit, 0.16).duration)  # compiled and scheduled
result = pulse.simulate(rabi, qubit, 0.16)  # simulated on the CPU
print("populations:", [round(p, 3) for p in result.level_populations(qubit)])
```

```text
length: 32 ns
populations: [0.026, 0.973, 0.001]
```
