---
repo: "colinl/node-red-contrib-pid"
name: "node-red-contrib-pid"
description: "A node-red PID loop controller node intended for the control of real world processes"
readmeQualityOk: true
url: "https://github.com/colinl/node-red-contrib-pid"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [65, 35]
stars: 28
forks: 17
openIssues: 3
closedIssues: 28
watchers: 4
contributors: 7
recentReleases: 1
createdAt: "2016-11-14T14:30:15Z"
lastCommitAt: "2026-12-30T11:07:47Z"
lastReleaseAt: "2026-11-15T13:30:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 88
undervaluedScore: 48
maintainers: ["colinl", "avk999"]
openGraphImageUrl: "https://opengraph.githubassets.com/31dafc17e8fd3d212987060a9a79eb08a7acfe24322f15588c97046b8a1fa048/colinl/node-red-contrib-pid"
---

node-red-contrib-pid
=====================

A [Node-RED] node which operates as a PID loop controller node intended for the control of real world processes.

Install
-------

Run the following command in the root directory of your Node-RED install

    npm install node-red-contrib-pid

Usage
-----

Pass the node a process value in **msg.payload** at regular intervals and configure (or pass in via a message) a setpoint and tuning parameters and the algorithm will generate a required power output between 0 and 1 in **msg.payload** using a Proportional+Integral+Derivative algorithm.
    
Any message received with a **msg.topic** other than those defined below is assumed to contain the current process value in **msg.payload** and the control algorithm will be run, passing on the required power in **msg.payload**.

The properties below can also be set using **msg.---**. For example, to change the setpoint you can set the message attribute **msg.setpoint** to the required value. Using this method, it is possible to set multiple PID properties using the same message. When using this method to set the properties **msg.payload** should contain the process value.
