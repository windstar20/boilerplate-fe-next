# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: [e.g., Python 3.11, Swift 5.9, Rust 1.75 or NEEDS CLARIFICATION]  
**Primary Dependencies**: [e.g., FastAPI, UIKit, LLVM or NEEDS CLARIFICATION]  
**Storage**: [if applicable, e.g., PostgreSQL, CoreData, files or N/A]  
**Testing**: [e.g., pytest, XCTest, cargo test or NEEDS CLARIFICATION]  
**Target Platform**: [e.g., Linux server, iOS 15+, WASM or NEEDS CLARIFICATION]
**Project Type**: [single/web/mobile - determines source structure]  
**Performance Goals**: [domain-specific, e.g., 1000 req/s, 10k lines/sec, 60 fps or NEEDS CLARIFICATION]  
**Constraints**: [domain-specific, e.g., <200ms p95, <100MB memory, offline-capable or NEEDS CLARIFICATION]  
**Scale/Scope**: [domain-specific, e.g., 10k users, 1M LOC, 50 screens or NEEDS CLARIFICATION]

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

### Required Compliance (NON-NEGOTIABLE)

- [ ] FSD Architecture compliance (app/, pages/, widgets/, features/, entities/, shared/)
- [ ] Server Components first (minimal 'use client' usage)
- [ ] TanStack Query for all data fetching
- [ ] Tailwind CSS v4 only (no CSS-in-JS libraries)
- [ ] PascalCase file/folder naming for components
- [ ] Test-First development approach
- [ ] Technology stack constraints (Next.js 16, React 19, pnpm only)
- [ ] TypeScript strict mode configuration
- [ ] Documentation hierarchy compliance
- [ ] Import ordering compliance (eslint-plugin-import rules)
- [ ] Zustand for global state (when needed)
- [ ] React Hook Form for forms (when needed)
- [ ] Zod for runtime type validation

### Verification Points

- Lighthouse Performance score 90+ requirement
- Test coverage 80% minimum for PRs
- Type errors 0% requirement
- CSS-in-JS dependencies 0% requirement
- FSD layer dependency rules enforcement

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
# FSD Architecture (MANDATORY for Next.js 16 + React 19)
src/
├── app/                    # Application layer (Next.js App Router)
│   ├── layout.tsx
│   ├── page.tsx
│   └── (routes)/
├── pages/                  # Pages layer (라우팅, 페이지 조합)
├── widgets/                # Widgets layer (독립적 UI 블록)
├── features/               # Features layer (사용자 시나리오)
│   └── [FeatureName]/
│       ├── ui/
│       ├── model/
│       ├── api/
│       └── index.ts
├── entities/               # Entities layer (비즈니스 엔티티)
└── shared/                 # Shared layer (공통 코드, UI Kit)
    ├── ui/
    ├── lib/
    ├── config/
    └── types/

tests/
├── unit/                   # 단위 테스트 (Vitest)
├── integration/            # 통합 테스트 (Playwright)
└── __mocks__/             # 테스트 모의 객체

# [REMOVE IF UNUSED] Legacy structure (NOT FSD compliant)
# src/
# ├── models/
# ├── services/
# └── lib/
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation                  | Why Needed         | Simpler Alternative Rejected Because |
| -------------------------- | ------------------ | ------------------------------------ |
| [e.g., 4th project]        | [current need]     | [why 3 projects insufficient]        |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient]  |
