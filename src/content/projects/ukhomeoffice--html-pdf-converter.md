---
repo: "UKHomeOffice/html-pdf-converter"
name: "html-pdf-converter"
description: "Convert HTML to a PDF"
readmeQualityOk: true
url: "https://github.com/UKHomeOffice/html-pdf-converter"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [95]
topics: ["hof-dep-scanner"]
stars: 5
forks: 2
openIssues: 2
closedIssues: 1
watchers: 5
contributors: 14
recentReleases: 0
createdAt: "2017-03-23T11:34:38Z"
lastCommitAt: "2026-12-15T10:03:23Z"
lastReleaseAt: "2026-08-24T15:29:22Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 59
undervaluedScore: 35
maintainers: ["adityababumallisettiHO", "jackbussHO", "vivekkumar-ho"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e8e4001b1c031fcf0fffd7c78b0ff79a9ee6d312eb0fba2e2533c3069e2c3ac/UKHomeOffice/html-pdf-converter"
---

# HTML PDF Converter

#### Uses Chrome Headless to convert HTML to a PDF

Send a HTML or Mustache template and receive a PDF stream as the response.

## Install and start

### Node App - Running a local html-pdf-instance in a docker container

Navigate to quay.io/ukhomeofficedigital/html-pdf-converter to find latest the tagged version. Docker will pull whichever version you specify.

For example, if the latest tagged version v2.4.3 then this command will need to be run:

```bash
docker pull quay.io/ukhomeofficedigital/html-pdf-converter:v3.1.0 
```
Once completed you can check the image is available locally by running: 
```bash 
docker image list
``` 
All HOF forms run locally on port 8080 and in some cases port 8081 may also be in use; so the html-pdf-converter should be run on another port. Currently port 8082 is recommended.

```bash
docker run -t -i -p 8082:8080 quay.io/ukhomeofficedigital/html-pdf-converter:**<tag>**
```

Observe following in terminal: 

```bash
2023-09-13T11:18:07.061Z - info: Listening on localhost:8080
```
