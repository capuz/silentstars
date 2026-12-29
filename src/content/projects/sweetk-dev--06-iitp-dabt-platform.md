---
repo: "sweetk-dev/06-IITP-DABT-Platform"
name: "06-IITP-DABT-Platform"
description: "6. Visualization SW for a big-data platform supporting independent living for persons with disabilities"
originalDescription: "6.장애인 자립 생활 지원 빅데이터 플랫폼 시각화 SW"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/sweetk-dev/06-IITP-DABT-Platform"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [74]
stars: 16
forks: 12
openIssues: 0
closedIssues: 24
watchers: 0
contributors: 13
recentReleases: 8
createdAt: "2025-06-20T03:40:58Z"
lastCommitAt: "2026-12-29T00:12:51Z"
lastReleaseAt: "2026-12-29T00:13:16Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 93
undervaluedScore: 85
maintainers: ["doa4004", "sweetk-dev", "sweetk-chaesuhyeon"]
openGraphImageUrl: "https://opengraph.githubassets.com/c85d263301689ec707debb7d3d90f5dd0ed0920c48e91c83b33bd712893808e4/sweetk-dev/06-IITP-DABT-Platform"
---

# IITP DABT Platform

IITP 장애인 데이터 탐색 및 활용 플랫폼 (Disability Data Access and Utilization Platform)

## 📋 프로젝트 개요

A big-data platform for supporting independent living of persons with disabilities, providing features such as data exploration, self-diagnosis, and policy recommendation.

> **서비스 경로**:
> - **단독 설치**: `/` (루트 경로)
> - **복합 설치** (Admin과 공존 시): `/hub` (서브패스)

## 🎯 핵심 특징

- **완전한 모듈화**: `@iitp-dabt-platform/common` 패키지를 통한 FE/BE 공통 타입 및 상수 관리
- **하드코딩 제거**: 모든 상수와 타입을 중앙에서 관리
- **타입 안전성**: TypeScript를 통한 컴파일 타임 타입 체크
- **일관된 API 처리**: 단일 API 클라이언트로 모든 API 호출 통합
- **중복 코드 제거**: 재사용 가능한 서비스와 훅으로 코드 중복 최소화
- **API_MAPPING 기반 파라미터 변환**: 자동 타입 변환 및 검증
- **암호화된 환경변수 지원**: 민감한 정보 보안 강화
- **Common enum 완전 활용**: 하드코딩 없는 일관된 enum 처리
