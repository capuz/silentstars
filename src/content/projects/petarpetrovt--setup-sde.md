---
repo: "petarpetrovt/setup-sde"
name: "setup-sde"
description: "Set up Intel's SDE binaries for GitHub Actions workflow"
readmeQualityOk: true
url: "https://github.com/petarpetrovt/setup-sde"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [76, 24]
stars: 12
forks: 4
openIssues: 1
closedIssues: 9
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2020-02-03T17:42:15Z"
lastCommitAt: "2026-12-16T09:10:42Z"
lastReleaseAt: "2023-09-05T06:31:42Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 71
undervaluedScore: 41
maintainers: ["petarpetrovt"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f92d09c0775b16e705d7cb3ddd71bb5d9b3a14809dfc7658d14c77f730c32be/petarpetrovt/setup-sde"
---

# setup-sde

> **Important**
>
> By using this action, you agree to the terms of Intel's SDE license, which is included in the extracted binary.

This action sets up Intel's SDE binaries for use in actions by:

- Downloading and extracting SDE binaries
- Providing environment variable

## Usage

See [action.yml](https://github.com/petarpetrovt/setup-sde/blob/HEAD/action.yml)

```YML
- name: Setup SDE binaries
  uses: petarpetrovt/setup-sde@v6.0
```

```YML
- name: Setup SDE binaries
  uses: petarpetrovt/setup-sde@v6.0
  with:
    environmentVariableName: MY_CUSTOM_NAME # default value is `SDE_PATH`
    sdeVersion: 10.17.0 # possible values: 10.17.0 (default), 10.13.1, 10.8.0, 9.58.0
```

> Works only for windows and linux.

## Authors

- **Petar Petrov**

See also the list of [contributors](https://github.com/petarpetrovt/setup-sde/graphs/contributors) who participated in this project.

## License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/petarpetrovt/setup-sde/blob/HEAD/LICENSE) file for details
