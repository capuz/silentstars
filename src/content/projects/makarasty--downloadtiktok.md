---
repo: "makarasty/DownloadTikTok"
name: "DownloadTikTok"
description: "🎞 Node.js library that can download videos from TikTok without watermark, using the site https://snapdouyin.app/"
readmeQualityOk: true
url: "https://github.com/makarasty/DownloadTikTok"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["nodejs", "nodejs-modules", "tiktok", "tiktok-api", "video", "videos", "telegram", "telegram-bot", "discord-bot", "download-tiktok"]
stars: 15
forks: 8
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-12-20T15:02:45Z"
lastCommitAt: "2026-12-28T13:33:00Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 70
undervaluedScore: 32
maintainers: ["makarasty"]
openGraphImageUrl: "https://opengraph.githubassets.com/f2949521af3342f50b2520f4b40b3f107f5ee841249d164e777f6462c5a109b4/makarasty/DownloadTikTok"
---

# downloadtiktok

Download TikTok videos without watermark, photo posts and audio from Node.js. One small file, no dependencies, types included.

```sh
npm i downloadtiktok
```

Needs Node.js 18 or newer. Works with `require` and `import`. TypeScript projects also need `@types/node`.

## Usage

```js
const { writeFile } = require('node:fs/promises')
const dt = require('downloadtiktok') // or: import dt from 'downloadtiktok'

async function main() {
	const result = await dt.downloadTiktok('https://www.tiktok.com/@tiktok/video/7106594312292453675')

	const videos = dt.filterNoWatermark(dt.filterVideo(result.medias))
	const best = dt.getBestMediaWithinLimit(videos, 50 * 1024 * 1024) // 50 MB
	if (!best) return console.log('Nothing fits')

	await writeFile('video.mp4', await dt.getBufferFromURL(best.url))
}

main().catch(console.error)
```

Full links and short `vm.tiktok.com` / `vt.tiktok.com` links both work.

### Photo posts

A photo post has images and usually music, but no video:

```js
const images = result.medias.filter((media) => media.extension === 'jpg')
```
