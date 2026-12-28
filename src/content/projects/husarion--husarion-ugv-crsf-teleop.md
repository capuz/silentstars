---
repo: "husarion/husarion_ugv_crsf_teleop"
name: "husarion_ugv_crsf_teleop"
description: "Teleoperate robots using a CRSF compatible remote control"
readmeQualityOk: true
url: "https://github.com/husarion/husarion_ugv_crsf_teleop"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2024-11-26T13:58:47Z"
lastCommitAt: "2026-12-28T12:12:39Z"
status: "thriving"
tags: []
healthScore: 89
undervaluedScore: 34
maintainers: ["rafal-gorecki"]
openGraphImageUrl: "https://opengraph.githubassets.com/26140e4097637855dd66570cb78dfc5ab9c21bc24fc95c5205091e9ee06400fe/husarion/husarion_ugv_crsf_teleop"
---

# husarion_ugv_crsf_teleop

## Getting started

To run the RadioMaster TX16S, you must meet certain requirements listed below:

### Software

- [**Docker Engine and Docker Compose**](https://docs.docker.com/engine/install/).
- Device with Linux based OS (e.g. robot, laptop).

### Hardware

- Hardware receiver dongle (ELRS receiver with an integrated USB to UART converter) connected to a USB port of the User Computer.

## Demo

[husarion_ugv_crsf_teleop](https://github.com/husarion/husarion_ugv_crsf_teleop) package creates a ROS 2 node, allowing control of the ROS-powered mobile and manipulation robots with a CRSF compatible RC remote such as RadioMaster TX16S. `crsf_teleop` node converts received CRSF packets from the receiver dongle to `geometry_msgs/Twist` message type in order to provide velocity commands for the robot.

The result of this demo will be the publication of a velocity messages on the ROS topic `/cmd_vel`. An example with a mobile robot will be described below.

### Start guide

#### 1. Setup udev rules

> [!WARNING] Husarion OS
> If you are using Husarion OS, you can skip this step as the udev rules are already set up.
