---
repo: "maiychrus25/OpenCoop-DX-OS"
name: "OpenCoop-DX-OS"
description: "Open-source digital transformation OS for agricultural cooperatives: headless core (SSO, API gateway, data, workflow), plug-in apps via manifest, and evidence-based HPDI metrics. OLP 2026 entry."
readmeQualityOk: true
url: "https://github.com/maiychrus25/OpenCoop-DX-OS"
homepage: "https://opentea.ahvlabs.com"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [45, 21]
topics: ["agriculture", "apache-apisix", "app-manifest", "cooperative", "digital-transformation", "dx-os", "headless", "hpdi", "iot", "keycloak"]
stars: 36
forks: 3
openIssues: 15
closedIssues: 26
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-07T15:51:48Z"
lastCommitAt: "2026-12-01T09:04:03Z"
lastReleaseAt: "2026-11-14T03:28:22Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 45
maintainers: ["maiychrus25", "Vudinhdat02"]
openGraphImageUrl: "https://opengraph.githubassets.com/97a9351387cbdea5303311ff1c77abae224b1cee6f0b7da17a5ed8dc1bc9dbaf/maiychrus25/OpenCoop-DX-OS"
---

[Vì sao](#-vì-sao-mã-nguồn-mở) •
  [Tính năng](#-tính-năng) •
  [Vai trò](#-vai-trò-và-chuyển-vai-trò) •
  [Kiến trúc](#-kiến-trúc-hệ-thống) •
  [Bắt đầu](#-bắt-đầu-nhanh) •
  [Mini-app](#-mini-app) •
  [Phát hành](#-bản-phát-hành-releases) •
  [Giấy phép](#-giấy-phép-và-thành-phần-osi)

---

## 🌱 Vì sao mã nguồn mở

OpenCoop DX-OS là hệ điều hành chuyển đổi số mã nguồn mở cho các hợp tác xã đa ngành tại Việt Nam (Chè, Tôm, Vải, Lúa, Làng nghề...), phát triển trên định hướng kiến trúc v2.0 ([ADR 0006](https://github.com/maiychrus25/OpenCoop-DX-OS/blob/HEAD/docs/adr/0006-opencoop-multi-coop-agentic-dxos.md)), với **OpenTea** là Domain Plugin tham chiếu đầu tiên cho chuỗi giá trị chè. Hệ thống nối **ban quản trị HTX**, **kế toán**, **cán bộ kỹ thuật** và **xã viên** trên một Lõi dùng chung cô lập theo từng HTX (`htx_code`), kết hợp Xưởng AI Agentic hỗ trợ nhập liệu và kiểm toán minh bạch.

Mã nguồn được phát hành theo **MIT**. Các thành phần làm nên lõi của hệ thống đều có giấy phép OSI, nên một HTX hay một đơn vị khác có thể tự chạy, kiểm tra và sửa đổi toàn bộ phần lõi. Phần không phải OSI chỉ là các tích hợp tuỳ chọn, và hệ thống chạy đầy đủ khi không có chúng.
