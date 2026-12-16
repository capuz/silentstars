---
repo: "captajn/TuiGoTiengViet"
name: "TuiGoTiengViet"
description: "Bộ gõ tiếng Việt offline cho Windows, macOS, Linux, Android và iOS — engine port từ UniKey, không telemetry, không lưu lịch sử gõ."
readmeQualityOk: true
url: "https://github.com/captajn/TuiGoTiengViet"
language: "Go"
languages: ["Go", "Kotlin", "Swift"]
languagePcts: [38, 28, 23]
topics: ["android", "golang", "ime", "input-method", "ios", "kotlin", "linux", "macos", "privacy", "swift"]
stars: 12
forks: 8
openIssues: 3
closedIssues: 6
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-09-22T10:51:00Z"
lastCommitAt: "2026-12-16T16:24:55Z"
lastReleaseAt: "2026-10-14T05:26:30Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 92
undervaluedScore: 61
maintainers: ["captajn", "FiorenMas", "NvnStar"]
openGraphImageUrl: "https://opengraph.githubassets.com/657b8a12e3d73abb677889f33b9b64673fb56b2840e0d17010f79b8a062e8992/captajn/TuiGoTiengViet"
---

Bộ gõ tiếng Việt cho Windows, Android, iOS, macOS và Linux.<br>
  Xử lý trên thiết bị · Không lưu lịch sử gõ · Không telemetry.

  one engine in Go, Kotlin and Swift. <a href="README.en.md"><strong>Full English README →</strong></a>

## Giới thiệu

**Tui Gõ** xử lý tiếng Việt ngay trên máy hoặc điện thoại của bạn. Engine được port từ UniKey/x-unikey sang Go, Kotlin và Swift; mỗi nền tảng dùng giao diện và cơ chế bàn phím native.

Windows có app portable; Android và iOS có app cài đặt cùng bàn phím; macOS tích hợp InputMethodKit; Linux tích hợp IBus. Không cần tài khoản để gõ.

## Gõ thử

~~~text
Telex   tieengs        →  tiếng
        xin chaof      →  xin chào
        nguwowif       →  người
VNI     vie6t5 nam     →  việt nam
~~~

Các cặp chuỗi trên được chính test của engine kiểm chứng (`app/engine/engine_test.go`).

## Tải về

Tệp cài đặt nằm ở [trang Releases](https://github.com/captajn/TuiGoTiengViet/releases). Chọn bản mới nhất cho nền tảng của bạn:
