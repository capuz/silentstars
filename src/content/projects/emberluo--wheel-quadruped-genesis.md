---
repo: "EmberLuo/wheel_quadruped_genesis"
name: "wheel_quadruped_genesis"
description: "This repository contains a wheel‑quadruped locomotion simulator and reinforcement learning framework based on the [Genesis simulator](https://github.com/Genesis-Embodied-AI/Genesis)."
readmeQualityOk: true
url: "https://github.com/EmberLuo/wheel_quadruped_genesis"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-11-08T15:45:39Z"
lastCommitAt: "2026-12-28T13:21:58Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 34
maintainers: ["EmberLuo"]
openGraphImageUrl: "https://opengraph.githubassets.com/47bb4c4aab43fef18b5831e03365daf287078ecb3b7f0826fc1d3d87b8999b64/EmberLuo/wheel_quadruped_genesis"
---

# wheel_quadruped_genesis

[中文文档](https://github.com/EmberLuo/wheel_quadruped_genesis/blob/HEAD/README_zh.md)

## Go2W locomotion

Train with Genesis and the bundled RSL-RL PPO, then run one exported actor in Genesis and MuJoCo. The training loop follows the Genesis Go2 example. Wheel control, history, rewards and transfer are specific to this project. Validation covers simulation only.

Run from the repository root in the environment described in [INSTALL.md](https://github.com/EmberLuo/wheel_quadruped_genesis/blob/HEAD/INSTALL.md).

~~~bash
python locomotion/model_test.py
python locomotion/wheel_legged_train.py -B 1024 --max_iterations 350 --log_dir logs/new_run
python locomotion/wheel_legged_eval.py --log_dir logs/new_run --ckpt 350 --backend both --seconds 8 --strict
~~~

Use the printed run directory. Add --terrain for the shared evaluation map. Evaluation results are saved under the run directory. Use --resume for full checkpoints and --warm-start when changing the scene or configuration.

## Credits

This repository is adapted from:
