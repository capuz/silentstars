---
repo: "rsasaki0109/vla_ros2"
name: "vla_ros2"
description: "ROS2-native runtime, benchmark, and adapter hub for Vision-Language-Action models."
readmeQualityOk: true
url: "https://github.com/rsasaki0109/vla_ros2"
homepage: "https://rsasaki0109.github.io/vla_ros2/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["benchmark", "embodied-ai", "inference-server", "openvla", "robot-learning", "robotics", "ros2", "vision-language-action", "vla", "lerobot"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-06-01T00:53:34Z"
lastCommitAt: "2026-12-31T11:24:54Z"
lastReleaseAt: "2026-12-30T04:59:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 57
maintainers: ["rsasaki0109", "AungKaung1928"]
openGraphImageUrl: "https://opengraph.githubassets.com/95cebf2e5ae3b6b09ede5b5839af32cab2b0977dc381734054b06fd73fd82f6f/rsasaki0109/vla_ros2"
---

# vla_ros2

ROS2-native on-robot runtime for Vision-Language-Action (VLA) models.

**Manipulation** – one arm, many tasks

topics, with one SmolVLA checkpoint for every task. Selected successful runs, sped up; the simulator
runs slower than real time to match CPU inference.</sub>

**Navigation** – one start, three destinations

inference on a CPU. Real runs from the same start, rendered again at twice the speed. A second model
finds the goal in the same image and stops the robot there. [Try it](https://github.com/rsasaki0109/vla_ros2/blob/HEAD/docs/navigation.md).</sub>

> VLA models move fast; robots need a stable runtime interface.
> `vla_ros2` wires **camera + instruction + robot state** to **typed actions**
> and publishes them on ROS2 topics, running inference locally on the robot.

```text
camera + instruction + robot state + timestamp
  -> stable VLA adapter boundary (local inference)
  -> typed VLAAction / VLAActionChunk
  -> ROS2 topic (/vla/action, /vla/action_chunk) + /diagnostics
```

**What you get**
