---
name: vercel-react-best-practices
description: >
  React and Next.js (including Next.js 16) performance optimization guidelines
  from Vercel Engineering. This skill applies to App Router–based applications,
  React Server Components, modern caching strategies, and streaming rendering.
  Concrete code rules live under /rules; this document defines when and why
  to apply them.
---

# Vercel React Best Practices

Vercel에서 유지·관리하는 **React 및 Next.js 애플리케이션을 위한 종합 성능 최적화 가이드**입니다.  
본 스킬은 **Next.js 16+ 기반 프로젝트**를 기준으로 설계되었으며,  
자동 코드 생성·리팩토링·리뷰를 수행하는 **에이전트 및 LLM**이 올바른 성능 판단을 내릴 수 있도록 돕는 **상위 가이드 문서**입니다.

총 **8개 카테고리, 45개 규칙**으로 구성되어 있으며,  
각 규칙은 **영향도(Impact) 기준 우선순위**에 따라 적용됩니다.

---

## When to Apply

다음 상황에서 이 스킬을 적용하십시오:

- 새로운 React 컴포넌트 또는 Next.js 페이지 작성 시
- App Router 기반 데이터 패칭 구조를 설계할 때
- React Server Components(RSC)를 사용하는 경우
- 성능 관점에서 코드 리뷰를 수행할 때
- 기존 React/Next.js 코드를 리팩토링할 때
- 번들 크기, 초기 로딩 시간, TTFB, hydration 성능을 개선할 때

---

## Supported Next.js Architecture

이 스킬은 다음 전제를 가진 **Next.js 16+ 프로젝트**에 최적화되어 있습니다:

- App Router (`/app`)를 기본 라우팅 시스템으로 사용
- React Server Components(RSC)가 기본 활성화
- Server Actions를 통한 mutation 및 side-effect 처리
- Streaming + Suspense 기반 렌더링 전략 사용
- React.cache, fetch cache 등 현대적 캐싱 프리미티브 사용 가능

> ⚠️ Pages Router (`/pages`) 기반 프로젝트에서도 일부 규칙은 유효하지만,  
> 서버 컴포넌트·스트리밍·캐싱 관련 가이드는 직접적으로 적용되지 않을 수 있습니다.

---

## Next.js 16 Considerations

Next.js 16 환경에서 이 베스트 프랙티스를 적용할 때는 다음 원칙을 우선합니다:

- **Server-first 컴포넌트 설계**
- **Client Boundary 최소화**
- **Blocking 렌더링 대신 Streaming UI**
- **명령형 데이터 패칭보다 선언적 데이터 의존성**
- **Cache-aware 데이터 접근 패턴**

이 문서는 “어떻게 구현할지”를 다루지 않습니다.  
구체적인 코드 패턴과 예시는 `/rules` 하위 문서의 책임입니다.

---

## Rule Categories by Priority

아래 카테고리는 **Next.js 16의 실행 특성(RSC, Streaming, Cache)** 을 기준으로 정의됩니다.

| Priority | Category | Impact | Prefix | Next.js 16 Context |
|---------|----------|--------|--------|--------------------|
| 1 | Eliminating Waterfalls | CRITICAL | `async-` | Server Component 스트리밍 차단 방지 |
| 2 | Bundle Size Optimization | CRITICAL | `bundle-` | Client Boundary 및 JS 페이로드 최소화 |
| 3 | Server-Side Performance | HIGH | `server-` | RSC 실행 및 캐시 효율 |
| 4 | Client-Side Data Fetching | MEDIUM-HIGH | `client-` | 명시적 Client Component 내부에서만 적용 |
| 5 | Re-render Optimization | MEDIUM | `rerender-` | 불필요한 클라이언트 반응성 제거 |
| 6 | Rendering Performance | MEDIUM | `rendering-` | Streaming + 부분 Hydration 최적화 |
| 7 | JavaScript Performance | LOW-MEDIUM | `js-` | Client 전용 로직 최적화 |
| 8 | Advanced Patterns | LOW | `advanced-` | 비동기 경계 간 안정성 확보 |

---

## Quick Reference

### 1. Eliminating Waterfalls (CRITICAL)

- `async-defer-await` – 실제 사용되는 분기 내부로 await 이동
- `async-parallel` – 독립 작업은 Promise.all() 사용
- `async-dependencies` – 부분 의존성은 better-all 사용
- `async-api-routes` – API 라우트에서 Promise는 먼저 시작하고 늦게 await
- `async-suspense-boundaries` – Suspense를 사용한 스트리밍

---

### 2. Bundle Size Optimization (CRITICAL)

- `bundle-barrel-imports` – 배럴 파일 대신 직접 import
- `bundle-dynamic-imports` – 무거운 컴포넌트는 next/dynamic 사용
- `bundle-defer-third-party` – 서드파티 스크립트는 hydration 이후 로드
- `bundle-conditional` – 기능 활성화 시에만 모듈 로드
- `bundle-preload` – hover/focus 시 preload로 체감 성능 개선

---

### 3. Server-Side Performance (HIGH)

- `server-cache-react` – 요청 단위 중복 제거에 React.cache() 사용
- `server-cache-lru` – 요청 간 캐싱에 LRU 캐시 사용
- `server-serialization` – Server → Client 전달 데이터 최소화
- `server-parallel-fetching` – fetch 병렬화를 위한 컴포넌트 재구성
- `server-after-nonblocking` – 논블로킹 후처리에 after() 사용

---

### 4. Client-Side Data Fetching (MEDIUM-HIGH)

- `client-swr-dedup` – SWR을 통한 요청 중복 제거
- `client-event-listeners` – 전역 이벤트 리스너 중복 제거

---

### 5. Re-render Optimization (MEDIUM)

- `rerender-defer-reads` – 콜백 전용 상태에 대한 불필요한 구독 방지
- `rerender-memo` – 비용 큰 연산을 memoized 컴포넌트로 분리
- `rerender-dependencies` – effect 의존성에 primitive 값 사용
- `rerender-derived-state` – 원본 값 대신 파생 boolean 구독
- `rerender-functional-setstate` – 안정적 콜백을 위한 함수형 setState
- `rerender-lazy-state-init` – 비싼 초기값은 useState에 함수 전달
- `rerender-transitions` – 긴급하지 않은 업데이트는 startTransition 사용

---

### 6. Rendering Performance (MEDIUM)

- `rendering-animate-svg-wrapper` – SVG가 아닌 wrapper에 애니메이션
- `rendering-content-visibility` – 긴 리스트에 content-visibility 적용
- `rendering-hoist-jsx` – 정적 JSX를 컴포넌트 외부로 이동
- `rendering-svg-precision` – SVG 좌표 정밀도 축소
- `rendering-hydration-no-flicker` – client-only 데이터는 inline script
- `rendering-activity` – show/hide에 Activity 컴포넌트 사용
- `rendering-conditional-render` – && 대신 삼항 연산자 사용

---

### 7. JavaScript Performance (LOW-MEDIUM)

- `js-batch-dom-css` – CSS 변경은 class/cssText로 묶기
- `js-index-maps` – 반복 조회는 Map 사용
- `js-cache-property-access` – 루프 내부 속성 캐싱
- `js-cache-function-results` – 함수 결과를 모듈 레벨 Map에 캐싱
- `js-cache-storage` – localStorage/sessionStorage 접근 캐싱
- `js-combine-iterations` – filter/map 반복 병합
- `js-length-check-first` – 비용 큰 연산 전 length 체크
- `js-early-exit` – 조기 return
- `js-hoist-regexp` – RegExp 생성은 루프 외부로
- `js-min-max-loop` – min/max는 sort 대신 loop 사용
- `js-set-map-lookups` – O(1) 조회를 위해 Set/Map 사용
- `js-tosorted-immutable` – 불변성을 위해 toSorted() 사용

---

### 8. Advanced Patterns (LOW)

- `advanced-event-handler-refs` – 이벤트 핸들러를 ref에 저장
- `advanced-use-latest` – 안정적인 콜백 ref를 위해 useLatest 사용

---

## Separation of Concerns

이 문서(SKILL.md)는 다음을 정의합니다:

- **언제** 규칙을 적용해야 하는가
- **왜** 해당 패턴이 Next.js 16 성능에 중요한가
- **어떤 유형의 문제를 우선 고려해야 하는가**

모든 **구현 세부사항, 코드 예제, 리팩토링 가이드는 `/rules` 디렉토리**에 존재해야 합니다.

에이전트 또는 LLM은 다음 절차를 따릅니다:

1. SKILL.md를 읽어 적용 여부와 우선순위를 판단
2. 관련된 rule 파일을 `/rules`에서 로드
3. 구체적인 코드 변경을 적용하거나 제안

---

## Common Triggers in Next.js 16 Projects

다음 상황에서는 이 스킬을 적극 적용해야 합니다:

- 컴포넌트가 의도치 않게 Client Component로 전환됨
- Server Component에서 async 작업이 순차적으로 실행됨
- Suspense boundary가 없거나 너무 넓게 설정됨
- Server → Client로 큰 객체가 전달됨
- 서버에서 파생 가능한 상태를 클라이언트 state로 관리 중

---

## Full Compiled Document

모든 규칙이 확장된 전체 문서는 다음 파일을 참고하십시오:

**`AGENTS.md`**
