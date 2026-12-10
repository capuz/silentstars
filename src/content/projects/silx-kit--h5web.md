---
repo: "silx-kit/h5web"
name: "h5web"
description: "React components for data visualization and exploration"
readmeQualityOk: true
url: "https://github.com/silx-kit/h5web"
homepage: "https://h5web.panosc.eu/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["hdf5", "visualization", "react", "data-visualization"]
stars: 269
forks: 35
openIssues: 49
closedIssues: 405
watchers: 8
contributors: 14
recentReleases: 0
createdAt: "2020-02-21T15:24:53Z"
lastCommitAt: "2026-12-10T15:54:38Z"
lastReleaseAt: "2021-06-23T09:17:35Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "community_hub"]
healthScore: 96
undervaluedScore: 41
maintainers: ["axelboc", "github-actions[bot]", "loichuder"]
openGraphImageUrl: "https://opengraph.githubassets.com/54f2458e90bbadc854eb5c78643f179d68deb02fe59e734fa5d84a1eeb858956/silx-kit/h5web"
discussionCount: 30
---

# H5Web: React components for data visualization and exploration

H5Web is a collection of React components to visualize and explore data. It
consists of three packages:

- **@h5web/lib**: visualization components built with
  [react-three-fiber](https://github.com/react-spring/react-three-fiber).
- **@h5web/app**: a component to explore and visualize data stored in HDF5 (or
  HDF5-like) files, and data providers to connect this component to various
  back-end solutions.
- **@h5web/h5wasm**: an additional data provider that can read HDF5 files
  straight in the browser.

> While H5Web was initially built with the HDF5 format in mind, `@h5web/lib`
> visualization components are not tied to HDF5 and can be used to visualize
> data from any source. Also, `@h5web/app` lets you write your own data provider
> and can therefore work with any other hierarchical data format.

If you're after a ready-made solution to view local HDF5 files, take a look at
[myHDF5](https://myhdf5.hdfgroup.org/), at the
[Visual Studio Code extension](https://marketplace.visualstudio.com/items?itemName=h5web.vscode-h5web)
or at the [JupyterLab extension](https://github.com/silx-kit/jupyterlab-h5web).
