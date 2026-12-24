---
repo: "sirikiki/Stereo-Motion-Measurement"
name: "Stereo-Motion-Measurement"
description: "Turn your low-cost stereo camera into a 3D motion tracker! A Windows desktop app with live XYZ, interactive trajectories, guided stereo calibration, and recording/playback."
readmeQualityOk: true
url: "https://github.com/sirikiki/Stereo-Motion-Measurement"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["computer-vision", "machine-vision", "stereo-calibration", "stereo-vision", "3d-tracking", "camera-calibration", "data-visualization", "motion-tracking", "opencv-python"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-10-20T01:01:10Z"
lastCommitAt: "2026-12-24T10:48:24Z"
lastReleaseAt: "2026-12-02T14:53:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 71
undervaluedScore: 36
maintainers: ["sirikiki"]
openGraphImageUrl: "https://opengraph.githubassets.com/3eb4d7384502faabaa0f14bec70c25df9d9030279eea33ec80f6860e5c9e27cb/sirikiki/Stereo-Motion-Measurement"
discussionCount: 2
---

# Stereo Motion Measurement

**From stereo camera images to inspectable 3D motion.**

A Windows desktop application for tracking a black circular marker, visualizing its trajectory, and reviewing recorded measurements.

[Get started](#quick-start) · [Features](#features) · [Algorithms](#how-it-works) · [Data](#data-and-session-format) · [Roadmap](#roadmap)

**A software made by Siri.y**

## Overview

Stereo Motion Measurement brings stereo acquisition, marker detection, triangulation, visualization, and session management into one desktop interface. It is intended for small-scale motion experiments, educational stereo-vision work, and investigation of practical tracking problems.

The project started from an interest in VR-style handheld tracking: seeing a real object's movement appear as a three-dimensional trajectory on screen. The current release focuses on a simpler, inspectable target: **one solid black circle on a light background**.

**Configure camera → create or import calibration → activate and save → select the marker in both views → track → save → replay.**
