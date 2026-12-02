---
repo: "adityakamath/sts_hardware_interface"
name: "sts_hardware_interface"
description: "ROS 2 Control Hardware (System) Interface for STS series motors from Feetech and other manufacturers"
readmeQualityOk: true
url: "https://github.com/adityakamath/sts_hardware_interface"
homepage: "https://kamathrobotics.com/hardware-abstraction-for-sts3215-servos"
language: "C++"
languages: ["C++"]
languagePcts: [83]
topics: ["feetech", "robotics", "ros2", "ros2-control", "servo-motor"]
stars: 21
forks: 7
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-12-29T17:02:02Z"
lastCommitAt: "2026-12-01T23:56:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 63
maintainers: ["adityakamath", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6a6b0e04848a696b8b1ccabcfb26d08a6a0faf867799b09ef40f92bcfe50fba/adityakamath/sts_hardware_interface"
fundingLinks: ["KO_FI:https://ko-fi.com/kamathsblog"]
---

# STS Hardware Interface

`ros2_control` `SystemInterface` for Feetech STS series servo motors (STS3215 and compatible).

**Status:** Modes 0 (Position), 1 (Velocity) and 2 (PWM/Effort) are tested on physical hardware; torque-magnitude calibration is still in progress. `/one_key_calibration` is covered by mock-mode unit tests only and is untested on hardware.

## Features

- **Multi-motor:** 1 to 253 motors on one serial bus, with SyncWrite for chains
- **Three operating modes per motor:** Position, Velocity and PWM/Effort, mixable on the same bus
- **State feedback:** position, velocity, load, voltage, temperature, current, motion status
- **Safety:** broadcast emergency stop, hardware limits, automatic error recovery
- **EEPROM configuration:** optional per-joint PID and protection parameters written at startup
- **Read-only joints:** joints with no command interface have torque disabled but still report state, so a leader arm can share a bus with follower arms
- **REP-103:** automatic direction inversion for counter-clockwise-positive rotation
- **Mock mode:** hardware-free simulation for development and tests
- **Motor diagnostics node:** health, stall, voltage, current and…
