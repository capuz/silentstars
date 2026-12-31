---
repo: "peterbaumert/netbox-device-view"
name: "netbox-device-view"
description: "NetBox plugin that renders a visual CSS grid representation of a device's physical ports and interfaces on the device detail page"
readmeQualityOk: true
url: "https://github.com/peterbaumert/netbox-device-view"
homepage: "https://pypi.org/project/netbox-device-view/"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["netbox", "netbox-plugin", "css-grid", "dcim", "django", "network-automation", "python"]
stars: 71
forks: 12
openIssues: 1
closedIssues: 38
watchers: 6
contributors: 10
recentReleases: 3
createdAt: "2023-05-31T13:18:33Z"
lastCommitAt: "2026-12-31T11:26:41Z"
lastReleaseAt: "2026-12-30T20:35:20Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 55
maintainers: ["peterbaumert", "marcinpsk", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b15f34577a51916b7a41842b0a006fd7f31834522ee41437f7d9b5be7ca1126/peterbaumert/netbox-device-view"
---

# NetBox Device View Plugin

See the ports of a device the way they look in the rack. The plugin adds a **Device View** tab to each device in NetBox and draws its front and rear panel as a scalable SVG, with the state of every port from your NetBox data.

**Full documentation: [peterbaumert.github.io/netbox-device-view](https://peterbaumert.github.io/netbox-device-view/)**

## Features

- **Port states at a glance:** green is connected, yellow has a cable but no far end, grey is free and red is disabled.
- **Links on every port:** hover over a port to see its far end and open the cable trace, or click it to open the component.
- **Virtual chassis:** all members are shown on one page.
- **Module variants:** the panel changes with the installed module, for example an uplink module.
- **Simple layouts:** a short YAML text per device type. You can import layouts from a NetBox Data Source, for example a Git repository.
- **API:** other tools can get the [rendered layout](https://peterbaumert.github.io/netbox-device-view/rendered-layout-api/) of a device.

### Cable colours

Fill each port with the colour of its cable. A cable without a colour gets stripes.
