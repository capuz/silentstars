---
repo: "sensmore/kappe"
name: "kappe"
description: "Kappe is an efficient data migration tool designed to seamlessly convert and split ROS2 MCAP files."
readmeQualityOk: true
url: "https://github.com/sensmore/kappe"
homepage: "https://pypi.org/project/kappe/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["data", "mcap", "migration", "ros2", "kappe"]
stars: 112
forks: 7
openIssues: 0
closedIssues: 4
watchers: 5
contributors: 7
recentReleases: 0
createdAt: "2023-02-19T19:30:50Z"
lastCommitAt: "2026-12-26T12:01:01Z"
lastReleaseAt: "2023-10-26T15:02:12Z"
status: "thriving"
tags: []
healthScore: 72
undervaluedScore: 30
maintainers: ["siliconlad", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/603862885/762010b3-88b8-4943-ac21-50b2cbdde889"
---

# Kappe

Kappe converts and splits MCAP recordings. You can rename topics, change timestamps, transform point clouds and convert ROS 1 messages to ROS 2.

## Table of contents

- [Kappe](#kappe)
  - [Table of contents](#table-of-contents)
  - [Installation](#installation)
    - [Usage](#usage)
  - [Convert](#convert)
    - [Topic](#topic)
      - [Rename a topic](#rename-a-topic)
      - [Remove a topic](#remove-a-topic)
    - [Frame ID Mapping](#frame-id-mapping)
    - [Drop Messages](#drop-messages)
    - [Topic Times](#topic-times)
      - [Update the ROS header time](#update-the-ros-header-time)
      - [Change ROS Timestamp to publish time](#change-ros-timestamp-to-publish-time)
      - [Change MCAP pub/log time from ROS header](#change-mcap-publog-time-from-ros-header)
      - [Add a time offset to ROS Timestamp](#add-a-time-offset-to-ros-timestamp)
    - [Pointcloud](#pointcloud)
      - [Remove zero points from PointCloud2](#remove-zero-points-from-pointcloud2)
      - [Rotate a pointcloud](#rotate-a-pointcloud)
      - [Remove ego bounding box points from the pointcloud](#remove-ego-bounding-box-points-from-the-pointcloud)
      -…
