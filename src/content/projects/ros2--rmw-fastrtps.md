---
repo: "ros2/rmw_fastrtps"
name: "rmw_fastrtps"
description: "Implementation of the ROS Middleware (rmw) Interface using eProsima's Fast RTPS."
readmeQualityOk: true
url: "https://github.com/ros2/rmw_fastrtps"
language: "C++"
languages: ["C++"]
languagePcts: [98]
stars: 210
forks: 155
openIssues: 67
closedIssues: 231
watchers: 38
contributors: 106
recentReleases: 0
createdAt: "2015-05-13T14:00:18Z"
lastCommitAt: "2026-11-30T15:17:04Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "fork_magnet"]
healthScore: 90
undervaluedScore: 44
maintainers: ["mini-1235", "mjcarroll", "fujitatomoya"]
openGraphImageUrl: "https://opengraph.githubassets.com/c68148a0876631697c2ad98f539c38d803bbf40093245051da1ec7bcc22ab722/ros2/rmw_fastrtps"
---

# ROS 2 Middleware Implementation for eProsima's Fast DDS

`rmw_fastrtps` is a [ROS 2](https://docs.ros.org/en/rolling) middleware implementation, providing an interface between ROS 2 and [eProsima's](https://www.eprosima.com/index.php) [Fast DDS](https://github.com/eProsima/Fast-DDS) middleware.

## Getting started

This implementation is available in all ROS 2 distributions, both from binaries and from sources.
You can specify Fast DDS as your ROS 2 middleware layer in two different ways:

1. Exporting `RMW_IMPLEMENTATION` environment variable:
    ```bash
    export RMW_IMPLEMENTATION=rmw_fastrtps_cpp
    ```
1. When launching your ROS 2 application:
    ```bash
    RMW_IMPLEMENTATION=rmw_fastrtps_cpp ros2 run <your_package> <your application>
    ```

## Advance usage

ROS 2 only allows for the configuration of certain middleware features.
For example, see [ROS 2 QoS policies](https://docs.ros.org/en/rolling/Concepts/About-Quality-of-Service-Settings.html#qos-policies).
In addition to ROS 2 QoS policies, `rmw_fastrtps` sets the following Fast DDS configurable parameters:
