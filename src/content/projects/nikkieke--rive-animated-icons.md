---
repo: "nikkieke/rive_animated_icons"
name: "rive_animated_icons"
description: "This Flutter package provides rive animated icons that can be customized to suit your preference."
readmeQualityOk: true
url: "https://github.com/nikkieke/rive_animated_icons"
homepage: "https://pub.dev/packages/rive_animated_icon"
language: "HTML"
languages: ["HTML"]
languagePcts: [73]
topics: ["animation", "icon-pack", "icons", "rive"]
stars: 70
forks: 15
openIssues: 1
closedIssues: 8
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2024-04-26T02:31:26Z"
lastCommitAt: "2026-12-29T11:26:56Z"
lastReleaseAt: "2026-12-29T11:29:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 34
maintainers: ["nikkieke"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ece5891c128bf7183f1aed78aa2162f8d136691ba99f6d9a34ed6b761552498/nikkieke/rive_animated_icons"
---

# RiveAnimatedIcons - 50+ Icons Available! 🚀

This package provides rive animated icons that can be customized to suit your preference. It includes the riveIcon type, onTap, color and other parameters to give you a level of control.

## Icons Sample ⬇️

## Example

```dart

RiveAnimatedIcon(
    riveIcon: RiveIcon.home,
    style: RiveIconStyle.filled,
    width: 50,
    height: 50,
    color: Colors.green,
    strokeWidth: 3,
    loopAnimation: false,
    onTap: (){},
    onHover: (value){}                          
),

```

## Required parameter

#### riveIcon:
This parameter is used to define the icon type from the RiveIcon enum

## Optional parameters

#### style:
This parameter is used to choose between the stroke (`RiveIconStyle.stroke`, default) and filled (`RiveIconStyle.filled`) variant of the icon

#### width:
This parameter is used to set the icon width

#### height:
This parameter is used to set the icon height

#### color:
This parameter is used to set icon color

#### loopAnimation:
When this parameter is set to `true` the icon's animation will be on loop

#### onTap:
This callback is set by the user to perform actions onTap
