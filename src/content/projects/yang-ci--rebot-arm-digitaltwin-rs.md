---
repo: "Yang-Ci/ReBot_Arm_DigitalTwin_RS"
name: "ReBot_Arm_DigitalTwin_RS"
description: "ReBot Arm B601-RS digital twin and control stack: ROS 2, MoveIt, MuJoCo, web control, hardware driver, and agents."
originalDescription: "ReBot Arm B601-RS digital twin and control stack: ROS 2, MoveIt, MuJoCo, web control, hardware driver, and agents."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS"
homepage: "https://yang-ci.github.io/ReBot_Arm_DigitalTwin_RS/"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [47, 45]
stars: 8
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-12T02:21:58Z"
lastCommitAt: "2026-12-17T05:31:59Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 45
maintainers: ["Yang-Ci", "Welt-liu"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ef9099ab08d65059efddc0049a62c2fdc146df5c50a2fd457c024c4b3fa5a6d/Yang-Ci/ReBot_Arm_DigitalTwin_RS"
---

# ReBot Arm Digital Twin & Control Stack — B601-RS

A complete control and simulation project for B601-RS (RobStride + SocketCAN). It includes the ROS 2 real-robot driver, a Three.js web page, an RS-specific MuJoCo dynamics scene, vision detection, trajectory/IK, and an MCP grasping agent.

The standalone browser MuJoCo demo is maintained at [reBot_RS_Sim](https://github.com/Yang-Ci/reBot_RS_Sim).

This project does not simply re-skin the DM model as RS. RS uses an independent mechanical model, MIT control, 125 Hz online smoothing, real-robot feedback animation, and a safety state machine. For the specific differences, see:

- [Complete Chinese user manual](https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS/blob/HEAD/USER_MANUAL_ZH.md)
- [DM/RS control modes, frequencies, speeds and optimization comparison](https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS/blob/HEAD/DM_RS_COMPARISON_ZH.md)
- [RS data flow and processing chain](https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS/blob/HEAD/DATA_FLOW_RS_ZH.md)
- [Complete developer manual](https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS/blob/HEAD/DEVELOPER_GUIDE_ZH.md)
