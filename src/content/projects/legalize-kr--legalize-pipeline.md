---
repo: "legalize-kr/legalize-pipeline"
name: "legalize-pipeline"
description: "A code repository for collecting and managing Korean laws, precedents, administrative rules, local ordinances, and other legal materials of the Republic of Korea"
originalDescription: "대한민국의 법령/판례/행정규칙/자치법규 등을 수집하고 관리하기 위한 코드 저장소"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/legalize-kr/legalize-pipeline"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["korean-law", "korean-text-processing", "korean-precedent", "legalize-kr", "korean-administrative-rules", "korean-ordinances", "legal-documents", "public-data", "python"]
stars: 33
forks: 12
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-04-01T12:31:43Z"
lastCommitAt: "2026-11-28T12:12:07Z"
lastReleaseAt: "2026-11-22T05:07:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 45
maintainers: ["9bow", "epruseal"]
openGraphImageUrl: "https://opengraph.githubassets.com/13df79e011e7f5d26122aa90797272b33a0e8ff60f778ab734cc8d10046ca6be/legalize-kr/legalize-pipeline"
---

# legalize-pipeline

한국 법령 및 판례 데이터를 수집·변환·검증하는 파이프라인입니다.

> 이 저장소는 [`legalize-kr/legalize-kr`](https://github.com/legalize-kr/legalize-kr)(법령 데이터), [`legalize-kr/precedent-kr`](https://github.com/legalize-kr/precedent-kr)(판례 데이터), [`legalize-kr/legalize-web`](https://github.com/legalize-kr/legalize-web)(웹사이트), [`legalize-kr/compiler`](https://github.com/legalize-kr/compiler)(법령 컴파일러, Rust)와 함께 사용됩니다.

## 패키지 구조

| 패키지 | 설명 |
|--------|------|
| `core/` | 공유 인프라 (HTTP, 스로틀, 원자적 I/O, 카운터) |
| `laws/` | 법령 수집·변환·검증 파이프라인 |
| `precedents/` | 판례 수집 파이프라인 |
| `images/` | 법령 이미지 추출·다운로드 파이프라인 |

자세한 사용법은 각 패키지의 README를 참조하세요.

## 빠른 시작

### 1. 설정

```bash
pip install -r requirements.txt
```

환경 변수 `LAW_OC`에 [국가법령정보센터 OpenAPI](https://open.law.go.kr) 키를 설정합니다:

```bash
export LAW_OC=your-openapi-key
```

또는 `.env` 파일을 생성합니다:

```
LAW_OC=your-openapi-key
```

### 2. 법령 파이프라인

#### 전체 import (최초)

```bash
# 모든 법령
python -m laws.import_laws

# 특정 유형만 (예: 법률)
python -m laws.import_laws --law-type 법률

# 미리보기
python -m laws.import_laws --limit 10 --dry-run

# CSV 파일에서 (API 키 없이)
python -m laws.import_laws --csv /path/to/법령검색목록.csv
```
