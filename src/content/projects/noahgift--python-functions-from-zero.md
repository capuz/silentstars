---
repo: "noahgift/Python-Functions-from-Zero"
name: "Python-Functions-from-Zero"
description: "this is a repo for building Python functions from Zero"
readmeQualityOk: true
url: "https://github.com/noahgift/Python-Functions-from-Zero"
language: "Python"
languages: ["Python"]
languagePcts: [67]
topics: ["education", "functions", "github-actions", "python"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-02-11T04:37:52Z"
lastCommitAt: "2026-12-29T17:48:13Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 45
maintainers: ["noahgift"]
openGraphImageUrl: "https://opengraph.githubassets.com/b09a188d13c35d70a6b7e976c887a3a173b87f5beb4d9ef112daf640238dbcf8/noahgift/Python-Functions-from-Zero"
---

# Python-Functions-from-Zero
this is a repo for building Python functions from Zero

## Getting Started

* Create scaffold:  `Makefile`, `requirements.txt`, `hello.py`

* Create a virtualenv: `virtualenv ~/.python-functions-zero`

* Source it:  `source ~/.python-functions-zero/bin/activate`

### Run CLI

` ./cli.py  --color "red"`

### Test project

`make lint && make test`

### Containerize this project

You can [read this sample project](https://github.com/noahgift/container-from-scratch-python)

#### Build

`docker build --tag=cli-aws .`

#### Run

`docker run -it cli-aws python cli.py --color "Red"`

#### Pull it

`docker pull noahgift/cli-aws`

### Serverless

```python
def lambda_handler(event, context):
    print(f"This is the event {event}")
    if event["name"] == "Marco":
        return "Polo"
    return "No!"
```

`aws lambda invoke --function-name <MyFunction> \
    --payload '{"name": "Bob" }' out.txt`    

### Deploy to A Container as a Service

https://github.com/noahgift/cloudrun-flask
