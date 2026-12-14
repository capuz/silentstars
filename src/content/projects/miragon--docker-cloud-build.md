---
repo: "Miragon/docker-cloud-build"
name: "docker-cloud-build"
description: "Docker Cloud Build is a GitHub Action that can be used to build Docker images using Google Cloud Storage, Google Cloud Build and Google Container Registry."
readmeQualityOk: true
url: "https://github.com/Miragon/docker-cloud-build"
homepage: "https://github.com/marketplace/actions/docker-cloud-build"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["gcp", "google-cloud", "google-cloud-build", "docker", "ci-cd", "google-container-registry"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 10
recentReleases: 5
createdAt: "2021-04-23T11:32:19Z"
lastCommitAt: "2026-12-14T09:41:34Z"
lastReleaseAt: "2026-11-16T07:58:17Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "release_machine"]
healthScore: 91
undervaluedScore: 86
maintainers: ["renovate[bot]", "alex-praschek", "miragon-release-please[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad424934a26c899f8e73a2a1cc43f7206b2b4915ff16d1e09dd125d5cfeab11f/Miragon/docker-cloud-build"
---

# Docker Cloud Build

Docker Cloud Build is a GitHub Action that can be used to build Docker images using Google Cloud Storage, Google Cloud
Build and Google Artifact Registry. It also has some more features:

- Build images for commits and tags
- Include files by specifying wildcard patterns
- Custom image tag format using branch name, hash, date, and time
- Add more tags such as latest, branch-latest or custom constants

## Usage

Just include the action in your workflow like this:

```yaml
- name: Build Docker Image
  uses: Miragon/docker-cloud-build@v2.1.10
  with:
    gcp-project-id: my-project-id
    gcp-service-account-key: ${{ secrets.GCP_SA_KEY }}
    gcp-registry-repository: my-repository
    image-name: my-image-name
    image-sources: build/libs/*.jar,Dockerfile,some-other-file
```

## Configuration

The action can be configured by specifying several configuration options that are described in detail in the following
paragraphs.

### Configuring GCP

To use Google Cloud services such as Cloud Build, Cloud Storage, or Artifact Registry, you first have to configure
this action. You can use the following options.
