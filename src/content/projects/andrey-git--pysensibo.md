---
repo: "andrey-git/pysensibo"
name: "pysensibo"
description: "asyncio-friendly python API for Sensibo (https://sensibo.com). Requires Python 3.4+"
readmeQualityOk: true
url: "https://github.com/andrey-git/pysensibo"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["sensibo"]
stars: 13
forks: 9
openIssues: 0
closedIssues: 5
watchers: 5
contributors: 4
recentReleases: 0
createdAt: "2017-04-22T05:46:51Z"
lastCommitAt: "2026-12-14T19:56:20Z"
lastReleaseAt: "2022-04-23T22:44:42Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 93
undervaluedScore: 70
maintainers: ["gjohansson-ST", "dependabot[bot]", "giladger"]
openGraphImageUrl: "https://opengraph.githubassets.com/4920bcb16282b0776810c6bb5701b67bdb7f095bf886de663a09d978c179a660/andrey-git/pysensibo"
fundingLinks: ["GITHUB:https://github.com/gjohansson-ST"]
---

# pysensibo
asyncio-friendly python API for Sensibo (https://sensibo.com). Supported on Python 3.11+

Package has been made specifically for [Home Assistant](https://www.home-assistant.io/)

For example usage see test-files

## Event stream

The Sensibo API has an event stream (Server-Sent Events) that tells when a device
changes. With an open stream there is no need to poll the devices frequently:

```python
from contextlib import aclosing

from pysensibo import (
    EVENT_CHANGED,
    EVENT_HELLO,
    EVENT_MEASUREMENTS,
    SensiboClient,
    update_measurements,
)

data = await client.async_get_devices_data()
async with aclosing(client.async_stream_events()) as events:
    async for event in events:
        if event.name == EVENT_MEASUREMENTS and update_measurements(data, event):
            continue  # data has the new measurements
        if event.name in (EVENT_HELLO, EVENT_CHANGED, EVENT_MEASUREMENTS):
            data = await client.async_get_devices_data()
```

`aclosing` closes the connection at once when the loop stops before the stream ends.
