---
repo: "aorinngoDo/nicochannel_comment"
name: "nicochannel_comment"
description: "Sheeta comments downloader. / Saves comments from sheeta-based sites such as Niconico Channel Plus."
originalDescription: "Sheeta comments downloader. / ニコニコチャンネル プラスなどのsheetaサイトからコメントを保存します"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/aorinngoDo/nicochannel_comment"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["nicochannel", "video", "comments", "danmaku", "niconico", "nicovideo", "xml", "sheeta"]
stars: 16
forks: 2
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-04-08T16:53:11Z"
lastCommitAt: "2026-12-27T12:45:19Z"
lastReleaseAt: "2025-03-19T17:11:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 43
maintainers: ["claude", "aorinngoDo"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8a2c6517d913747d9895f3ace54642afae47b20f61caf2b5166b25755d1ade9/aorinngoDo/nicochannel_comment"
discussionCount: 0
---

# nicochannel_comment

Comment(s) downloader for nicochannel.jp (and sheeta).  
Downloads comments from sheeta-based sites such as Niconico Channel Plus and converts them into XML files usable with various software.

## Install/Installation

If using [uv](https://docs.astral.sh/uv/) (uv provides Python 3.10 or later):

```shell-session
$ uv tool install git+https://github.com/aorinngoDo/nicochannel_comment
$ nicochannel-comment --help
```

To update, use `uv tool upgrade nicochannel-comment`. To run once without installing, use
`uvx --from git+https://github.com/aorinngoDo/nicochannel_comment nicochannel-comment`.

To use without Python, use the executable from Releases.

## Usage

### Interactive mode

- Easier to use without specifying any options

### Non-interactive mode

- Specifying the `-b` option skips the interactive screen. The URL must be specified as an argument. Useful when entering a channel URL.
