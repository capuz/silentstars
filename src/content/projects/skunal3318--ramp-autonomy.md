---
repo: "skunal3318/Ramp-Autonomy"
name: "Ramp-Autonomy"
description: "Ramp ascent and descent autonomy for a loaded wheeled AMR: a ROS 2 / Gazebo stack for the pitch-bias, shifting-CG and wheel-slip failure modes flat-floor Nav2/MPPI navigation doesn't handle."
readmeQualityOk: true
url: "https://github.com/skunal3318/Ramp-Autonomy"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["amr", "autonomous-robots", "gazebo", "mobile-robots", "mppi", "nav2", "navigation", "robotics", "ros2", "ros2-jazzy"]
stars: 5
forks: 4
openIssues: 14
closedIssues: 15
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-11-21T14:02:26Z"
lastCommitAt: "2026-12-15T17:01:38Z"
lastReleaseAt: "2026-11-21T14:19:25Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 90
undervaluedScore: 62
maintainers: ["skunal3318", "4thul0krishn4", "furtinihenrique"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1466602012/09603577-eaff-42dc-ae20-087dd0a7e7e9"
discussionCount: 0
---

# Ramp Autonomy

### Ramp ascent and descent for a *loaded* wheeled AMR - the part flat-floor navigation quietly gets wrong

**[See it run](#-see-it-run) · [The problem](#-the-problem) · [How it works](#-how-it-works) · [Results](#-results) · [Four findings](#-four-findings-worth-your-time) · [Quickstart](#-quickstart)**

---

Construction-site AMRs - the kind that move material between floors - cross temporary ramps constantly. Almost all published navigation work,
standard Nav2/MPPI tuning included, assumes flat ground. **This project treats the ramp as its own control and safety problem** rather than
something a flat-floor planner should power through.

It is a simulation project, deliberately. Everything below is a Gazebo result, and sim-to-real is an explicit separate phase, not something
quietly deferred - see [`docs/roadmap.md`](https://github.com/skunal3318/Ramp-Autonomy/blob/HEAD/docs/roadmap.md).
