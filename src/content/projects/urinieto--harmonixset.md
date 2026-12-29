---
repo: "urinieto/harmonixset"
name: "harmonixset"
description: "The Harmonix Set: Beats, Downbeats, and Structural Annotations for Pop Music"
readmeQualityOk: true
url: "https://github.com/urinieto/harmonixset"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "Python"]
languagePcts: [60, 40]
stars: 258
forks: 33
openIssues: 0
closedIssues: 13
watchers: 7
contributors: 5
recentReleases: 1
createdAt: "2019-06-25T01:29:19Z"
lastCommitAt: "2026-12-29T17:08:23Z"
lastReleaseAt: "2026-12-29T06:49:49Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 27
maintainers: ["urinieto"]
openGraphImageUrl: "https://opengraph.githubassets.com/56be08a48ffecf89b4825e9bdea45e31d4b08aa758cd86b252aa14269082646e/urinieto/harmonixset"
---

# The Harmonix Set

Beats, downbeats, and functional structural annotations for 912 Western Pop tracks, gathered by [Harmonix](https://www.harmonixmusic.com/games).

**New in v1.3:** all the tracks are now [matched to YouTube videos](#using-youtube-audio), with 99.7% of the beats within 20 ms of the original recordings.

## Using YouTube Audio

The annotated recordings were edited for a game: many have cuts, repeats, or a different speed than the released versions. For each track, an _edit map_ describes how to go from a specific YouTube video to the original recording:

```mermaid
flowchart LR
    V[YouTube video] --> M{{Edit map}}
    M --> A[Annotations moved to<br/>the timeline of the video]
    M --> R[Audio rebuilt with<br/>the original timeline]
```

```
pip install -r src/youtube/requirements.txt     # Python 3.11 or newer. ffmpeg is also needed
python src/youtube/build.py                     # add --render to also rebuild the original timeline
```
