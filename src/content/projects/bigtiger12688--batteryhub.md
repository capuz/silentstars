---
repo: "BigTiger12688/BatteryHub"
name: "BatteryHub"
description: "Windows battery monitor for Bluetooth and 2.4 GHz devices. Track keyboards, mice, headsets, gamepads and wireless mics from one tray icon. 500+ models and variants, custom USB HID profiles and low battery alerts. | Windows 蓝牙与 2.4G 无线外设电量监控，支持自定义设备、托盘显示和低电提醒。"
readmeQualityOk: true
url: "https://github.com/BigTiger12688/BatteryHub"
homepage: "https://bigtiger12688.github.io/BatteryHub/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [70, 20]
topics: ["airpods", "battery-history", "battery-level", "battery-monitor", "bluetooth", "bluetooth-battery", "bluetooth-le", "gamepad", "keychron", "low-battery-alert"]
stars: 29
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-12-20T14:59:26Z"
lastCommitAt: "2026-12-23T10:30:53Z"
lastReleaseAt: "2026-12-22T21:34:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 51
maintainers: ["BigTiger12688"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1504490935/d5e8ba2d-078b-48a6-90b3-6a2d3d66298f"
discussionCount: 2
promoted: true
postedAt: "2026-12-22T12:58:34.172Z"
---

See which Bluetooth or 2.4 GHz device needs charging right from the Windows tray.<br>
  BatteryHub learns how each battery charges and drains. See <a href="#-battery-analysis-adaptive-learning-and-smart-calibration"><strong>why the level changed</strong></a> and <a href="#-alerts-and-battery-life"><strong>how much time you have left</strong></a>.<br>

## 🧩 Custom devices and community profiles

**Set it up once. Share it with anyone who owns the same model.** A profile is a small JSON file that tells BatteryHub how to read a device’s battery. You can try it without rebuilding or reinstalling the app.

### Find a profile for your model

1. Search [Community profiles](https://github.com/BigTiger12688/BatteryHub/discussions/categories/show-and-tell) for your model. Check the receiver revision and connection type, then download the attached `.json` file.
2. Go to **Custom devices → Import profile → Choose file**. Select **Validate and import**, review any device queries, then choose **Save and test**.
3. Compare the readings with the device or vendor app as the battery level and charging state change. Enable monitoring once they match.
