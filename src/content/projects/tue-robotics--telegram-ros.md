---
repo: "tue-robotics/telegram_ros"
name: "telegram_ros"
description: "Telegram ROS bridge"
readmeQualityOk: true
url: "https://github.com/tue-robotics/telegram_ros"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 9
forks: 4
openIssues: 2
closedIssues: 6
watchers: 9
contributors: 10
recentReleases: 0
createdAt: "2018-04-28T12:07:56Z"
lastCommitAt: "2026-12-27T12:45:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 70
undervaluedScore: 44
maintainers: ["MatthijsBurgh", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/a95a1648bac78f0f641c2e0e26d61687b9f80821ea624ecb3fb2af42b1fb8445/tue-robotics/telegram_ros"
---

# telegram_ros

Bridges between a [Telegram](https://telegram.org/) conversation and [ROS 2](https://docs.ros.org).

The ROS 1 version is on the [`ros1`](https://github.com/tue-robotics/telegram_ros/tree/ros1) branch. See
[MIGRATION.md](https://github.com/tue-robotics/telegram_ros/blob/HEAD/MIGRATION.md) for what changed.

The repository holds two packages:

- `telegram_ros_interfaces`: the `Options` message
- `telegram_ros`: the `telegram_ros_bridge` node

Only a single Telegram user can send and receive text, images and locations to/from the ROS bridge.
A user must send the `/start` command to start a conversation. A new user can then `/start` as well and take over.
Once connected, a user can type `/stop` to disconnect

Currently, there is *no* authentication other than the whitelist (Issue #6)

## Installation (from source)

Go to the `src` directory of your colcon workspace and clone the repository from GitHub:

```bash
git clone https://github.com/tue-robotics/telegram_ros.git
```

Install the required dependencies:

```bash
rosdep install --from-paths telegram_ros -y -i
```
