---
repo: "nekomimi0128/34OS"
name: "34OS"
description: "It's very hyper ultra super mega light-weight OS"
readmeQualityOk: true
url: "https://github.com/nekomimi0128/34OS"
language: "Shell"
languages: ["Shell"]
languagePcts: [74]
topics: ["custom-os", "distro", "hobby", "japanese", "lightweight", "linux", "linux-distro", "operating-system", "osdev", "ubuntu"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 20
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-19T01:22:12Z"
lastCommitAt: "2026-12-26T10:30:43Z"
lastReleaseAt: "2026-11-24T05:21:54Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 61
maintainers: ["nekomimi0128", "Hakuho1215"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1463525203/d9dc6a77-21d6-44d2-9102-16f32c1feec3"
discussionCount: 1
---

# 34OS

[English](https://github.com/nekomimi0128/34OS/blob/HEAD/README.en.md) / [公式サイト](https://34os.nekomimi0128.com)

**バカ軽いOS。**

クソ重い最近のOSへの腹いせで作っている、個人開発の軽量Linuxディストリビューション。
名前の由来は「サンヨン = 3・4」。

**v2.2「TopNumber」は2026年12月25日 20:34に公開しました。** ISOは613.31MiB（34os-v2.1ab.iso）です。ダウンロード: https://github.com/nekomimi0128/34OS/releases/tag/v2.2 公開直後、窓の杜ダイジェストニュース（2026年12月25日）の一番上に掲載されました: https://forest.watch.impress.co.jp/docs/digest/2168311.html

## 34OSにしかないもの

- **コマンドの表舞台と裏舞台** — 日常コマンドだけをPATHに出し、残りは裏に隠す。裏舞台のコマンドを打つと「そのコマンドは表舞台にはありません。sudoをつけると引っ張り出せます」と日本語で案内する。aptで入れたコマンドは自動で表舞台に上がる
- **USBを抜くと停止画面** — ライブ起動中にUSBメモリを抜くと、黒い停止画面で理由とエラーコードを表示する
- **エラーは日本語** — コマンドが無い、表舞台に無い、タイプミスの候補まで日本語で出す
- **34man** — manページを早見表形式で読む独自マニュアル
- **自作デスクトップ「Astro」** — 自作ウィンドウマネージャ。左端のアイコン列と日本語ラベル、蒸気機関車の壁紙。Fluxboxはフラグ起動で残してある
- **613.31MiBで全部入り** — Firefox、自作タイプライター、電卓、書庫、設定アプリ、Mozc日本語入力まで入れてこのサイズ
