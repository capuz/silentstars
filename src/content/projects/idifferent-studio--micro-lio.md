---
repo: "iDifferent-studio/micro_lio"
name: "micro_lio"
description: "A compact 3DLiDAR-IMU combo sensor module"
readmeQualityOk: true
url: "https://github.com/iDifferent-studio/micro_lio"
language: "C"
languages: ["C"]
languagePcts: [97]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-29T13:48:17Z"
lastCommitAt: "2026-12-07T12:21:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 19
maintainers: ["iDifferent-studio"]
openGraphImageUrl: "https://opengraph.githubassets.com/df0f7e8aae20fb8a6fb154823efc9fd707d27f460b4761ae761458685e2d42b0/iDifferent-studio/micro_lio"
---

# Micro LIO

Micro LIO is a compact LiDAR-IMU combo sensor module that combines depth
measurements with inertial data for host-side applications such as mapping
and localization. It uses an STM32C552KEU6 microcontroller, a VL53L9
time-of-flight (ToF) sensor, and an LSM6DSV16X IMU. The firmware streams IMU
samples and either ToF point clouds or raw ToF frames over USB CDC. The ToF
sensor is triggered from the IMU data-ready timing.

The point cloud is generated on the MCU from the sensor's raw frames. The IMU
output includes acceleration, angular velocity, and
quaternion data. The firmware also accepts a USB command to enter the STM32 system
DFU bootloader.

| Front | Back |
| --- | --- |
|  |  |
