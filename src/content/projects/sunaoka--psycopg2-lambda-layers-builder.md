---
repo: "sunaoka/psycopg2-lambda-layers-builder"
name: "psycopg2-lambda-layers-builder"
description: "psycopg2 AWS Lambda layers builder"
readmeQualityOk: true
url: "https://github.com/sunaoka/psycopg2-lambda-layers-builder"
language: "Makefile"
languages: ["Makefile", "Dockerfile"]
languagePcts: [49, 46]
topics: ["lambda-layers", "python", "psycopg2"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-05-19T07:49:27Z"
lastCommitAt: "2026-12-03T02:53:27Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 32
maintainers: ["sunaoka"]
openGraphImageUrl: "https://opengraph.githubassets.com/0cefe1830f23dda7f7440bce45e8c1fda7307e967770cbee210fbeb9ab042fc4/sunaoka/psycopg2-lambda-layers-builder"
---

# psycopg2 AWS Lambda layers builder

AWS Lambda layer for psycopg2

## Build

### For Python 3.15

```bash
make PYTHON=3.15 ARCH=arm64  # or ARCH=x86_64
```

## Creating a layer

<https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html#configuration-layers-create>

```bash
aws lambda publish-layer-version \
    --layer-name psycopg2-2.9.13-python3.15-arm64 \
    --zip-file fileb://psycopg2-2.9.13-python3.15-arm64.zip \
    --compatible-runtimes python3.15
```

## Testing on AWS Lambda

```python
import psycopg2

def handler(event, context):
    return psycopg2.__version__
```
