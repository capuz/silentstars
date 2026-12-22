---
repo: "nano-ros-project/nano-ros"
name: "nano-ros"
description: "no_std ROS 2 client for microcontrollers and RTOS (Zephyr, FreeRTOS, NuttX, ThreadX) and Linux. Rust-first with C/C++ APIs; pluggable Zenoh / XRCE-DDS / Cyclone DDS backends; interoperates with standard ROS 2."
readmeQualityOk: true
url: "https://github.com/nano-ros-project/nano-ros"
homepage: "https://newslabntu.github.io/nano-ros-book/"
language: "Rust"
languages: ["Rust"]
languagePcts: [58]
topics: ["cortex-m", "cyclonedds", "dds", "embedded", "esp32", "freertos", "micro-ros", "microcontroller", "middleware", "no-std"]
stars: 20
forks: 3
openIssues: 522
closedIssues: 589
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-01-17T09:32:50Z"
lastCommitAt: "2026-12-22T08:10:05Z"
lastReleaseAt: "2026-11-07T04:08:20Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 64
maintainers: ["jerry73204"]
openGraphImageUrl: "https://opengraph.githubassets.com/85d808c65a612660b6102351f9c3b3ad542ff5742a66153da09b9f3071650105/nano-ros-project/nano-ros"
postedAt: "2026-11-26T13:11:12.893Z"
---

# nano-ros

**ROS 2 nodes on microcontrollers and real-time operating systems.**

You write a node in Rust, C or C++. nano-ros builds it into firmware for your
board, and the board joins your ROS 2 graph like any other node: `ros2 topic
echo` on your computer sees what it publishes, and a ROS 2 launch file can
bring it up.

**[Read the book](https://nano-ros-project.github.io/nano-ros-book/)** to install nano-ros, run your first node and pick a
board.

## Seen in a real system: RTSS@Work 2026

At RTSS@Work 2026, a small NXP S32K344 board running nano-ros on Zephyr served
as the **safety island** of an automated car. It ran Autoware's own
minimal-risk-maneuver nodes, ported with their upstream sources, launch files
and messages nearly unchanged. It watched an NVIDIA AGX Orin running Autoware
2.1.0 while that computer drove a car in the CARLA simulator, and it stopped
the car by itself when the main computer failed:
