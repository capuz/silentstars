---
repo: "TobyBaril/EarlGrey"
name: "EarlGrey"
description: "Earl Grey: A fully automated TE curation and annotation pipeline"
readmeQualityOk: true
url: "https://github.com/TobyBaril/EarlGrey"
homepage: "https://genome-ecology.com"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [47, 31]
topics: ["bioinformatics", "genomics", "transposable-elements", "genome-annotation", "genome-analysis", "te-annotations"]
stars: 231
forks: 29
openIssues: 4
closedIssues: 253
watchers: 6
contributors: 7
recentReleases: 0
createdAt: "2021-09-30T15:48:34Z"
lastCommitAt: "2026-11-30T15:20:44Z"
lastReleaseAt: "2023-07-05T08:08:42Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 93
undervaluedScore: 37
maintainers: ["TobyBaril", "hyphaltip", "chenyangsu"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/412126708/2d2a051d-ca55-4ecd-97f8-fb4c43c52240"
discussionCount: 9
---

https://anaconda.org/bioconda/earlgrey) [](https://anaconda.org/bioconda/earlgrey) [](https://anaconda.org/bioconda/earlgrey)

# Earl Grey

Earl Grey is a full-automated transposable element (TE) annotation pipeline, leveraging the most widely-used tools and combining these with a consensus elongation process to better define _de novo_ consensus sequences when annotating new genome assemblies.

# Contents

[Changes in Latest Release](#changes-in-latest-release)

[Test Your Installation](#test-your-installation)

[Example Run](#example)

[References and Acknowledgements](#references-and-acknowledgements)

[Usage Without Installation](#usage-without-installation)

[Recommended Installation](#recommended-installation-with-conda-or-mamba)

[Docker Container](#docker-container)

# Important Considerations

Earl Grey v7.4.2 uses Dfam 4.0 through the FamDB package. After installation, you MUST download the required Dfam partitions before running analyses. Earl Grey will generate a helper script (`configure_dfam40.sh`) and provide guidance when you run it for the first time. Choose partitions carefully, as the selected subset can influence annotation results and disk usage.
