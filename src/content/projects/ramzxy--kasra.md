---
repo: "ramzxy/kasra"
name: "kasra"
description: "Kasra is a Persian font that displays «کتابه من» as «کتابِ من» without changing the original text. Three neural networks inside the font itself detect the he-kasra (ه as kasra)."
originalDescription: "کسره یه فونت فارسیه که «کتابه من» رو «کتابِ من» نشون می‌ده، بدون اینکه متن اصلی عوض بشه. سه تا neural network داخل خود فونت هکسره رو تشخیص می‌دن."
descriptionLang: "fa"
readmeQualityOk: true
url: "https://github.com/ramzxy/kasra"
homepage: "https://ramzxy.github.io/kasra/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["font", "neural-network", "opentype", "persian", "typography"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-27T07:25:47Z"
lastCommitAt: "2026-12-27T15:42:45Z"
lastReleaseAt: "2026-12-27T07:26:06Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 18
maintainers: ["ramzxy"]
openGraphImageUrl: "https://opengraph.githubassets.com/8df40c92df5ee182f11625f906c1b538ad42fd4f99d4d7d51a5bec03211f7afd/ramzxy/kasra"
---

# Kasra

Kasra is a Persian font that detects the he-kasra (the final ه pronounced as kasra) while you type.

For example, it displays «کتابه من کجاست؟» ("Where is my book?") as «کتابِ من کجاست؟», but in «این کتابه خیلی خوبه» it does not change the final «ه» of «کتابه».

[Online demo](https://ramzxy.github.io/kasra/) · [Download font (TTF)](https://github.com/ramzxy/kasra/releases/latest/download/Kasra.ttf) · [Web version (WOFF2)](https://github.com/ramzxy/kasra/releases/latest/download/Kasra.woff2)

To use it, install the font and select it in your application. Kasra only changes the appearance of text. If you copy the text, you get exactly what you typed.

## How does it work?

When you write «دسته», it is not yet clear whether you meant «دستِ من» ("my hand") or «دسته گل» ("a bouquet of flowers"). So typing the next word may change the shape of the previous word.

Three small neural networks run inside the font itself. Each one gives the «ه» a score based on the surrounding letters and words. If the final score is positive, the font displays a kasra instead of «ه».
