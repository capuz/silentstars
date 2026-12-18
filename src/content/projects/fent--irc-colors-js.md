---
repo: "fent/irc-colors.js"
name: "irc-colors.js"
description: "Color and formatting for irc bots made easy. Inspired by colors.js and cli-color."
readmeQualityOk: true
url: "https://github.com/fent/irc-colors.js"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["node", "irc", "colors"]
stars: 36
forks: 6
openIssues: 0
closedIssues: 11
watchers: 1
contributors: 5
recentReleases: 2
createdAt: "2011-07-23T16:14:12Z"
lastCommitAt: "2026-12-18T05:38:28Z"
lastReleaseAt: "2026-11-16T23:43:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 51
maintainers: ["fent", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb3c581b8715726a6df7d942ab29f12ff7575ea9e05149351c249ad6027be1de/fent/irc-colors.js"
---

# irc.colors.js

Color and formatting for irc made easy.

# Usage

```javascript
const c = require('irc-colors');
...
ircbot.say('#chan', c.blue('hello everyone')); // prints blue text
ircbot.say('#chan', c.underline.red('WARNING')); // can be chained
ircbot.say('#chan', c.white.bgblack('inverted')); // white text with black background

warn = c.bold.red.bgyellow;
ircbot.say('#chan', warn('BIGGER WARNING')); // bold red text with yellow background
ircbot.say('#chan', c.rainbow('having fun!'); // prints rainbow colored text
```

### But wait, there's more!

If you don't mind changing the prototype of the String object, then use the global() function.

```javascript
require('irc-colors').global()
...
ircbot.say('#chan', 'say something'.irc.red()); // prints red text
ircbot.say('#chan', 'hi everyone!'.irc.green.bold()); // prints green bold text
ircbot.say('#chan', 'etc etc'.irc.underline.grey.bgblack()) // chains work too
```
