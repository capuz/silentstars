---
repo: "HalfBilt/P4CAN-Link"
name: "P4CAN-Link"
description: "P4CAN-Fusion: ESP32-P4 + C6 CAN gateway (base firmware features, card-style dashboard, BLE control apps with JSON UI update)"
readmeQualityOk: true
url: "https://github.com/HalfBilt/P4CAN-Link"
language: "C"
languages: ["C", "HTML"]
languagePcts: [40, 39]
stars: 9
forks: 1
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-25T00:07:29Z"
lastCommitAt: "2027-01-02T10:38:15Z"
lastReleaseAt: "2027-01-02T10:11:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 45
maintainers: ["HalfBilt", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa0acf61d0c2d17b601652cddf3206e34a9fbafca9f53bb10fcdcdc1857c3f3b/HalfBilt/P4CAN-Link"
---

# P4CAN Link

基于 **ESP32-P4 + ESP32-C6** 的特斯拉三路原生 CAN 总线网关固件、板载网页后台与 Android / iOS 双端 App。通过 `vehicle_profile.h` 支持运行期无缝切换 Model 3 / Model Y 全系车型（Legacy / Highland / Juniper / Model Y L，兼容 HW3 与 HW4）。

| 项目 | 说明 |
| --- | --- |
| 当前版本 | 固件 `v3.5.1-Link` / App `3.5.1`（Shell `26` / 内置界面 `30510`），详见 [CHANGELOG.md](https://github.com/HalfBilt/P4CAN-Link/blob/HEAD/CHANGELOG.md) |
| 支持车型 | Model 3 Legacy、Model 3 Highland、Model Y Legacy（HW3 / HW4）、Model Y Juniper、Model Y L |
| 硬件平台 | Waveshare ESP32-P4-WIFI6（ESP32-P4 双核 RISC-V + ESP32-C6 无线协处理器，ESP-Hosted SDIO，32 MB Flash / 32 MB PSRAM，v3.2） |
| 通信链路 | Wi-Fi AP/STA 中继优先，断线自动切 BLE GATT 隧道；三路 CAN 抓包支持 16 MB PSRAM 环形缓冲与 `.p4cb` 二进制直出 |
| 在线演示 | https://halfbilt.github.io/P4CAN-Link/demo/ （内置模拟数据） |
| 开源协议 | GPL-3.0-or-later，见 [LICENSE](https://github.com/HalfBilt/P4CAN-Link/blob/HEAD/LICENSE) 与 [THIRD_PARTY.md](https://github.com/HalfBilt/P4CAN-Link/blob/HEAD/THIRD_PARTY.md) |

> **安全与合规免责声明**：写入类功能会直接向车辆 CAN 总线注入报文并改变车辆行为，仅限封闭场地或台架调试。使用前请确认环境安全、遵守当地交通法规，并随时准备人工接管。CAN 总线读写可能影响原厂质保或型式认证，一切风险与后果由使用者自行承担。

---
