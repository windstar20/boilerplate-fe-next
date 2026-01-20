# Dangboo Play FE Constitution

<!-- Version: 1.0.0 - Next.js 16 & React 19 기반 프로젝트 기술 원칙 -->

## Core Principles

### I. Feature-Sliced Design (FSD) Architecture (NON-NEGOTIABLE)

프로젝트는 FSD 레이어 구조를 따름:

```
src/
├── app/ # Application layer (Next.js App Router)
├── pages/ # Pages layer (라우팅, 페이지 조합)
├── widgets/ # Widgets layer (독립적 UI 블록)
├── features/ # Features layer (사용자 시나리오)
├── entities/ # Entities layer (비즈니스 엔티티)
└── shared/ # Shared layer (공통 코드, UI Kit)
```

레이어 간 의존성 규칙 위반 시 lint 에러 발생

### II. Server Components First (NON-NEGOTIABLE)

기본적으로 Server Components를 사용하고, 인터랙션이 필요한 경우만 'use client' 지시어 사용
Lighthouse Performance 스코어 90+ 유지

### III. TanStack Query Based Data Fetching (NON-NEGOTIABLE)

모든 서버 데이터 페칭은 TanStack Query 사용
Server Components에서는 직접 fetch, Client Components에서는 useQuery/useMutation 사용
데이터 페칭 로직에서 TanStack Query 사용률 100%

### IV. Tailwind CSS v4 Only (NON-NEGOTIABLE)

모든 스타일링은 Tailwind CSS v4 사용
CSS Modules, styled-components 사용 금지
공통 컴포넌트는 shared/ui에 Tailwind 기반으로 작성
CSS-in-JS 라이브러리 의존성 0개 유지

### V. PascalCase File/Folder Names (NON-NEGOTIABLE)

모든 컴포넌트 파일/폴더는 PascalCase 사용:
✅ `SearchBar/SearchBar.tsx`
✅ `UserProfile/UserProfile.tsx`
❌ `searchBar/search-bar.tsx`
❌ `user_profile/userProfile.tsx`
유틸리티/훅은 camelCase 사용
ESLint 커스텀 규칙으로 네이밍 검증

### VI. Test-First Development (NON-NEGOTIABLE)

모든 기능 개발은 테스트 작성 후 구현
Red-Green-Refactor 사이클 준수
테스트 없이 프로덕션 코드 작성 금지
PR 시 테스트 커버리지 80% 이상 필수

## Technology Stack Constraints

### Allowed Technologies (NON-NEGOTIABLE)

- **Framework**: Next.js 16 (App Router only)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Data Fetching**: TanStack Query v5
- **State Management**: Zustand (for global state when needed)
- **Form Handling**: React Hook Form (for form creation)
- **Runtime Type Validation**: Zod (for runtime type checking)
- **Testing**: Vitest, React Testing Library, Playwright
- **Type System**: TypeScript 5.7+
- **Package Manager**: pnpm
- **Icons**: Lucide React

### Forbidden Technologies (NON-NEGOTIABLE)

❌ Pages Router (Next.js)
❌ CSS-in-JS (styled-components, emotion)
❌ Redux, MobX (Server Components/TanStack Query로 대체)
package.json에 금지 라이브러리 존재 시 CI 실패

## Development Process

### TypeScript Strict Mode (NON-NEGOTIABLE)

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true
  }
}
```

타입 에러 0개 유지

### ESLint + Prettier Integration (SHOULD)

next lint 사용
pre-commit hook으로 자동 포맷팅
FSD 레이어 의존성 검증 규칙 추가
CI에서 lint 에러 0개

### Code Organization & Import Ordering (NON-NEGOTIABLE)

모든 import 문은 `eslint-plugin-import` 규칙에 따라 정렬:

1. **Node.js 내장 모듈** (fs, path 등)
2. **외부 라이브러리** (react, next, lucide-react 등)
3. **내부 모듈** (@/shared, @/features 등)
4. **상대 경로** (./, ../)
5. **타입 전용 import** (import type)

```typescript
// ✅ 올바른 import 순서 예시
import fs from "fs";
import path from "path";

import { useState } from "react";
import { NextPage } from "next";
import { Search } from "lucide-react";

import { Button } from "@/shared/ui";
import { useAuth } from "@/features/auth";

import { LocalComponent } from "./LocalComponent";
import type { User } from "./types";
```

eslint-plugin-import 설정으로 자동 정렬 강제

## Documentation & AI Collaboration

### AI Agent Development Guide Compliance (NON-NEGOTIABLE)

모든 코드 작성/수정 시 AGENT.md 필수 참조
AI 코딩 어시스턴트 사용 시 AGENT.md 규칙 준수
File Location: 프로젝트루트/AGENT.md
AI 생성 코드 PR 시 AGENT.md 준수 여부 체크리스트 필수

### Windsurf Rules Compliance (NON-NEGOTIABLE)

모든 코드 작성 시 .windsurf/rules/ 디렉토리 내 모든 규칙 파일 참조 필수

**실제 규칙 파일 분석 결과 (총 58개 파일):**

```
.windsurf/rules/
├── _sections.md                         # 섹션 정의 (성능 최적화 카테고리)
├── _template.md                         # 규칙 템플릿
│
├── 📊 성능 최적화 (Performance Optimization)
│   ├── performance-optimization-rule.md    # 종합 성능 최적화
│   ├── async-*.md (9개 파일)               # 비동기 처리 최적화 (워터폴 제거)
│   │   ├── async-api-routes.md
│   │   ├── async-defer-await.md
│   │   ├── async-dependencies.md
│   │   ├── async-parallel.md
│   │   └── async-suspense-boundaries.md
│   ├── bundle-*.md (5개 파일)              # 번들 최적화
│   │   ├── bundle-barrel-imports.md
│   │   ├── bundle-conditional.md
│   │   ├── bundle-dynamic-imports.md
│   │   └── bundle-preload.md
│   ├── server-*.md (4개 파일)               # 서버 성능
│   │   ├── server-after-nonblocking.md
│   │   ├── server-cache-lru.md
│   │   ├── server-parallel-fetching.md
│   │   └── server-serialization.md
│   ├── rendering-*.md (7개 파일)            # 렌더링 성능
│   │   ├── rendering-activity.md
│   │   ├── rendering-conditional-render.md
│   │   ├── rendering-content-visibility.md
│   │   ├── rendering-hoist-jsx.md
│   │   └── rendering-hydration-no-flicker.md
│   ├── rerender-*.md (6개 파일)             # 리렌더링 최적화
│   │   ├── rerender-defer-reads.md
│   │   ├── rerender-dependencies.md
│   │   ├── rerender-functional-setstate.md
│   │   └── rerender-transitions.md
│   └── js-*.md (12개 파일)                  # JavaScript 마이크로 최적화
│       ├── js-batch-dom-css.md
│       ├── js-cache-function-results.md
│       ├── js-combine-iterations.md
│       └── js-tosorted-immutable.md
│
├── 🧪 테스트 및 품질 (Testing & Quality)
│   ├── testing-guidelines.md               # 테스트 가이드라인
│   └── accessibility-guidelines.md         # 접근성 가이드라인 (WCAG)
│
├── 🎨 스타일링 및 UI (Styling & UI)
│   └── tailwind-css-best-practices.md      # Tailwind CSS 모범 사례
│
├── 🔧 개발 도구 및 언어 (Dev Tools & Language)
│   ├── typescript-usage-rule.md            # TypeScript 사용 규칙
│   └── react-19-specific-features.md      # React 19 특화 기능
│
├── 🌐 클라이언트 최적화 (Client Optimization)
│   ├── client-event-listeners.md          # 클라이언트 이벤트 처리
│   └── client-swr-dedup.md                 # SWR 중복 제거
│
├── 🚀 고급 패턴 (Advanced Patterns)
│   ├── advanced-event-handler-refs.md      # 고급 이벤트 핸들러
│   └── advanced-use-latest.md              # useLatest 훅 패턴
│
└── 📋 프로젝트 규칙 (Project Rules)
    └── specify-rules.md                     # 프로젝트별 통합 규칙
```

**핵심 규칙 요약 (카테고리별):**

- **🚨 성능 최적화 (CRITICAL/HIGH)**: React Server Components 우선, 워터폴 제거, 코드 분할, 병렬 페칭, 캐싱 전략
- **🧪 테스트 품질**: Jest + React Testing Library + Playwright 조합, 80%+ 커버리지, WCAG 2.1 AA 접근성
- **🎨 스타일링**: Tailwind CSS 유틸리티 우선, @apply 최소화, 반응형 디자인
- **🔧 개발 도구**: TypeScript strict mode, any 타입 회피, React 19 신기능 활용
- **⚡ 최적화 패턴**: JavaScript 마이크로 최적화, 렌더링 최적화, 리렌더링 제어

File Location: 프로젝트루트/.windsurf/rules/\*\*.md
PR 시 .windsurf/rules 위반 사항 자동 검증

## Governance

### Amendment Process

이 헌법은 모든 다른 관행보다 우선함
수정은 문서화, 승인, 이전 계획이 필요함
모든 PR/리뷰는 규정 준수 여부 검증 필수
복잡성은 정당화되어야 함
런타임 개발 지도는 [GUIDANCE_FILE] 사용

### Document Priority (NON-NEGOTIABLE)

1. CONSTITUTION.md (이 문서) - 변경 불가능한 원칙
2. AGENT.md - AI 협업 프로토콜
3. .windsurf/rules/.md - 도메인별 상세 규칙
4. .windsurf/skills/ - 재사용 가능한 워크플로우
5. README.md, CONTRIBUTING.md - 프로젝트 가이드

충돌 해결: 상위 우선순위 문서가 우선
문서 간 모순 발견 시 즉시 issue 생성 및 수정

## Appendix: Detailed Rule Mappings

### A. Performance Optimization Rules (43개 파일)

**Constitution Mapping**: II. Server Components First, III. TanStack Query Based Data Fetching

#### A.1. Async Processing (async-\*.md, 9개 파일)

- **async-parallel.md**: 병렬 데이터 페칭 → TanStack Query 병렬 처리
- **async-defer-await.md**: 워터폴 제거 → 성능 최적화 원칙
- **async-suspense-boundaries.md**: Suspense 경계 → Server Components 통합

#### A.2. Bundle Optimization (bundle-\*.md, 5개 파일)

- **bundle-dynamic-imports.md**: 동적 임포트 → 코드 분할 전략
- **bundle-conditional.md**: 조건부 로딩 → 불필요한 코드 제거
- **bundle-preload.md**: 프리로딩 → 성능 최적화

#### A.3. Server Performance (server-\*.md, 4개 파일)

- **server-parallel-fetching.md**: 병렬 페칭 → 서버 성능 최적화
- **server-cache-lru.md**: LRU 캐싱 → TanStack Query 캐싱
- **server-after-nonblocking.md**: 논블로킹 처리 → Server Components

#### A.4. Rendering Performance (rendering-\*.md, 7개 파일)

- **rendering-conditional-render.md**: 조건부 렌더링 → 최적화 전략
- **rendering-hydration-no-flicker.md**: 하이드레이션 최적화 → 사용자 경험
- **rendering-content-visibility.md**: 콘텐츠 가시성 → 성능 향상

#### A.5. Re-render Optimization (rerender-\*.md, 6개 파일)

- **rerender-memo.md**: React.memo → 불필요한 리렌더링 제거
- **rerender-transitions.md**: 트랜지션 → 비동기 상태 업데이트
- **rerender-functional-setstate.md**: 함수형 setState → 상태 관리 최적화

#### A.6. JavaScript Micro-optimizations (js-\*.md, 12개 파일)

- **js-combine-iterations.md**: 반복문 결합 → 성능 향상
- **js-cache-function-results.md**: 함수 결과 캐싱 → 메모이제이션
- **js-tosorted-immutable.md**: 불변 정렬 → 현대적 패턴

### B. Testing & Quality Rules (2개 파일)

**Constitution Mapping**: VI. Test-First Development

- **testing-guidelines.md**: Jest + React Testing Library + Playwright → TDD 원칙
- **accessibility-guidelines.md**: WCAG 2.1 AA → 접근성 표준 준수

### C. Styling & UI Rules (1개 파일)

**Constitution Mapping**: IV. Tailwind CSS v4 Only

- **tailwind-css-best-practices.md**: 유틸리티 우선 → CSS-in-JS 금지 원칙

### D. Dev Tools & Language Rules (2개 파일)

**Constitution Mapping**: Development Process - TypeScript Strict Mode

- **typescript-usage-rule.md**: Strict mode → 타입 안전성 강화
- **react-19-specific-features.md**: React 19 기능 → 현대적 패턴 활용

### E. Client Optimization Rules (2개 파일)

**Constitution Mapping**: III. TanStack Query Based Data Fetching

- **client-event-listeners.md**: 이벤트 처리 최적화 → 클라이언트 성능
- **client-swr-dedup.md**: SWR 중복 제거 → 데이터 페칭 최적화

### F. Advanced Pattern Rules (2개 파일)

**Constitution Mapping**: Technology Stack Constraints

- **advanced-event-handler-refs.md**: 고급 이벤트 처리 → 최적화 패턴
- **advanced-use-latest.md**: useLatest 훅 → 현대적 React 패턴

### G. Project Rules (1개 파일)

**Constitution Mapping**: Governance - Document Priority

- **specify-rules.md**: 프로젝트 통합 규칙 → 전체 가이드라인

### H. Meta Files (2개 파일)

- **\_sections.md**: 섹션 정의 → 규칙 분류 체계
- **\_template.md**: 규칙 템플릿 → 표준화된 규칙 작성

**Version**: 1.1.0 | **Ratified**: 2026-01-20 | **Last Amended**: 2026-01-21
