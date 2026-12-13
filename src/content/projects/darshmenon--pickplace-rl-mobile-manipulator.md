---
repo: "darshmenon/pickplace-rl-mobile-manipulator"
name: "pickplace-rl-mobile-manipulator"
description: "Mobile manipulator pick-and-place — UR3 arm on a diff-drive base, learned with TQC RL, a whole-body controller baseline and BC/DAgger in Gazebo/ROS2 and MuJoCo"
readmeQualityOk: true
url: "https://github.com/darshmenon/pickplace-rl-mobile-manipulator"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [66, 30]
topics: ["mobile-robots", "pick-and-place", "reinforcement-learning", "robotic-arm", "ros2", "rviz", "domain-randomization", "gymnasium", "robot-perception", "sim-to-real"]
stars: 32
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2025-08-31T10:39:41Z"
lastCommitAt: "2026-12-13T19:19:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 52
maintainers: ["darshmenon"]
openGraphImageUrl: "https://opengraph.githubassets.com/e000bdb85ea49a8c3afc486787322d06850d46365b2b3fb57a928cd965c15101/darshmenon/pickplace-rl-mobile-manipulator"
---

# ARES: UR3 Mobile Pick & Place

### WBC · Imitation · DAgger · TQC · MuJoCo · Gazebo

Write-ups: [Learned policies](https://robocloud-dashboard.vercel.app/learn/blog/learned-policies-mobile-manipulation) · [Whole-body control](https://robocloud-dashboard.vercel.app/learn/blog/whole-body-control-mobile-manipulators)

---

**A UR3 arm on a differential-drive base that picks a cube and places it, driven by a classical whole-body controller or by policies cloned from it.** One robot, one task, two simulators. You choose the parts:

| | Options |
|---|---|
| Controller | whole-body controller (WBC), TQC policy cloned from the WBC, the same policy after DAgger rounds |
| Simulator | MuJoCo (cloning, DAgger, scoring), Gazebo Harmonic (the WBC) |
| Task rule | default: resting cube on the platform (`--cube-success`); legacy soft metric: `--soft-success` (gripper after a lift) |
| Base in Gazebo | arm only, or `drive:=true` to drive up to the cube first |
| Cameras in Gazebo | none by default, or `ROBOT_CAMERAS=base`, `wrist` or `both` (RGB-D; set `ROBOT_CAMERAS_POINTS=1` for clouds) |
