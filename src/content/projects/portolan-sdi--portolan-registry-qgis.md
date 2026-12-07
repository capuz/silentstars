---
repo: "portolan-sdi/portolan-registry-qgis"
name: "portolan-registry-qgis"
description: "Browse and use data from the Portolan registry in QGIS."
readmeQualityOk: true
url: "https://github.com/portolan-sdi/portolan-registry-qgis"
homepage: "https://portolan-sdi.github.io/portolan-registry-qgis/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 13
forks: 1
openIssues: 3
closedIssues: 16
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2026-10-07T20:32:25Z"
lastCommitAt: "2026-12-07T12:28:58Z"
lastReleaseAt: "2026-12-07T11:36:04Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 58
maintainers: ["nlebovits", "dependabot[bot]", "portolan-renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d71098b27610acf875ebe1a55ce1bb568d6b37e3fc7d47819604ecf18ddaa5d6/portolan-sdi/portolan-registry-qgis"
---

# portolan-registry-qgis

A QGIS plugin for the [Portolan registry](https://github.com/portolan-sdi/portolan-registry). Browse its catalogs, then add their data to the map or download it. PMTiles draw with each collection's MapLibre style, and GeoParquet loads through DuckDB.

## Quick start

```bash
git clone https://github.com/portolan-sdi/portolan-registry-qgis
PLUGINS=~/.local/share/QGIS/QGIS3/profiles/default/python/plugins
ln -s "$PWD/portolan-registry-qgis/portolan_registry_qgis" \
  "$PLUGINS/portolan_registry_qgis"
```

QGIS 4 uses `QGIS4` in place of `QGIS3` in the path. Restart QGIS, enable **Portolan Registry** in the plugin manager, and open it from the **Web** menu. GeoParquet needs DuckDB 1.5.0 or newer in QGIS's Python.

## Documentation

See the [documentation](https://portolan-sdi.github.io/portolan-registry-qgis/) for installation, including Flatpak, usage, and development. The plugin and its documentation are also in [Spanish](https://portolan-sdi.github.io/portolan-registry-qgis/es/) and [French](https://portolan-sdi.github.io/portolan-registry-qgis/fr/).
