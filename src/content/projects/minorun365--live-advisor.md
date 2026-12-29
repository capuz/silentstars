---
repo: "minorun365/live-advisor"
name: "live-advisor"
description: "A Mac app that reads meeting transcripts and shows research results and suggestions for how to move the discussion forward in the menu bar"
originalDescription: "会議の文字起こしを読み、調査結果と議論の進め方の提案をメニューバーへ出す Mac アプリ"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/minorun365/live-advisor"
language: "Swift"
languages: ["Swift"]
languagePcts: [93]
topics: ["claude-code", "macos", "meeting-assistant", "swift"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-04T11:20:39Z"
lastCommitAt: "2026-12-29T08:06:26Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 12
maintainers: ["minorun365"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f6cba5c6a6a915e8f9b072eca4aadf23f26f983b8d81f0aae6efa38831d8513/minorun365/live-advisor"
---

# 助言さん

助言さんは、[文字起こしちゃん](https://github.com/minorun365/live-dictation)の文字起こしを読み取り、会議中に調査結果と議論の進め方の提案をメニューバーに表示する Mac アプリです。文字起こしちゃんの録音が始まると、すべての会議で自動で動きます。

## 主な機能

発言から、自分が持ち帰ると言った件、相手の質問、話が止まっている論点を見つけてカードにします。調査すれば答えが出るものは Web で調べ、論点には進め方の提案を付けます。

カードは新しいものが常に一番上に来るよう1列に並び、未読のカードには黒い点が付きます。1枚につき1つの話題だけを載せ、押すと理由や出典が開きます。

話に出た製品名や制度、料金や期限などの数字は、誰も質問していなくても先に調べておき、答えが分かってからカードにします。新しい結果が出ると、メニューバーのアイコンが変わります。

手元にある案件ごとの議事録やメモのフォルダを設定しておくと、会議の冒頭で同じ相手の過去の記録を探し、前回までの経緯と今日聞くとよいことをカードにします。会議の途中で「前回いくらでしたっけ」のように前の決定や金額が話に出たときも、答えになる記録を探し直します。見つけた経緯は、そのあとの提案にも使います。

「調べてほしい」と思ったら、「今すぐ提案」を押すか、どのアプリを使っているときでも `⌃⌥R` を押します。直近2分の話から調査する項目を選んで Web で調べ、該当するものが無ければ今やるとよいことを1つ提案します。

会議中に「Plannerに登録しときます」のように作業を頼まれたら、「依頼を確認」を押します。直近5分の発言から依頼を抜き出してカードにし、「Claude に渡す」を押すと、Claude デスクトップアプリに依頼文が入った新しいセッションが開きます。読んで送れば、いつもの Claude Code が MCP などを使って作業します。

判定の頻度、自動で動く条件、保存されるファイル、設定は [動作の詳細](https://github.com/minorun365/live-advisor/blob/HEAD/docs/behavior.md) にまとめています。
