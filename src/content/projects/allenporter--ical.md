---
repo: "allenporter/ical"
name: "ical"
description: "iCalendar rfc 5445 implementation in Python with recurring event support"
readmeQualityOk: true
url: "https://github.com/allenporter/ical"
homepage: "https://allenporter.github.io/ical/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["calendar", "ical", "icalendar", "ics", "rfc5545"]
stars: 50
forks: 25
openIssues: 9
closedIssues: 81
watchers: 1
contributors: 23
recentReleases: 0
createdAt: "2022-07-10T04:16:44Z"
lastCommitAt: "2026-12-22T20:08:04Z"
lastReleaseAt: "2022-10-01T23:55:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 60
maintainers: ["allenporter", "SolusCado", "proscar87"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0d6e401b4e8d0faf9a45bf3e31030b2a744e106e44c9755f137fe03a73110ee/allenporter/ical"
discussionCount: 2
---

# ical

A modern Python [RFC 5545](https://datatracker.ietf.org/doc/html/rfc5545) iCalendar library with **built-in recurring event support** — no companion libraries needed.

```python
from ical.calendar_stream import IcsCalendarStream

cal = IcsCalendarStream.calendar_from_ics(ics_content)

# Recurring events are automatically expanded — just iterate
for event in cal.timeline:
    print(event.start, event.summary)
```

## Why ical?

Most Python iCalendar libraries require two separate packages to handle recurring events:

```python
# The typical ecosystem approach — two libraries, two APIs
import icalendar
import recurring_ical_events

cal = icalendar.Calendar.from_ical(ics_content)
events = recurring_ical_events.of(cal).between(start, end)
```

`ical` handles this natively with a single, unified [`Timeline`](https://allenporter.github.io/ical/) interface, with a Pythonic API and validated inputs.
