# dangboo_org Development Guidelines

Auto-generated from all feature plans. Last updated: 2025-10-20

## Active Technologies
- TypeScript 5.x + Next.js Metadata API, next-sitemap (선택적) (021-seo-improvement)
- N/A (프론트엔드 전용, 백엔드 API 활용) (021-seo-improvement)
- TypeScript 5.x + Next.js 16.0.8 (App Router), React 19.2.1, TanStack Query v5 (022-specify-scripts-bash)
- N/A (프론트엔드 SEO 최적화) (022-specify-scripts-bash)
- YAML (GitHub Actions), Bash Scripts + Docker, OpenSSH, GitHub Actions (023-github-cicd)
- GitHub Secrets (SSH_PASSWORD, SSH_HOST, etc.) (023-github-cicd)
- TypeScript 5.x (strict mode) + Next.js 16.0.8, React 19.2.1, TailwindCSS, Shadcn/UI, React Hook Form, Zod, TanStack Query v5 (021-resume-profile-fields)
- Backend PostgreSQL (프론트엔드는 API 연동만) (021-resume-profile-fields)
- Backend API (Spring Boot REST API, PostgreSQL) (024-community-board)
- TypeScript 5+ (Next.js 16 최소 요구: TS 5.1.0+) (026-recreation-page)
- localStorage (클라이언트 측 설정 저장: roundSize, topic, items[], organizer) (026-recreation-page)

- N/A (클라이언트 사이드 PDF 생성) (020-resume-pdf-preview)

- TypeScript 5.x (strict mode) (002-feature-crawl-ministry)
- TypeScript 5.x (strict mode) + Next.js 15 (App Router), React 18, TanStack Query v5, Axios, Shadcn/UI, Zustand (005-crawl-detail)
- 쿠키 기반 JWT 토큰 저장 (Secure; SameSite=Strict) (005-crawl-detail)
- TypeScript 5.x, Node.js 20 (Alpine), Next.js 15 + Docker, Docker Compose, Bash Scripts, GitHub Actions (008-private-registry-deployment)
- 도커 사설 레지스트리 (`wonjun.asuscomm.com:5000`) (008-private-registry-deployment)
- TypeScript 5.x (strict mode) + Next.js 15, React 19, React Hook Form 7.66, Zod 4.1, TanStack Query 5.90, Axios 1.12 (009-resume-creation)
- Backend API (Spring Boot + PostgreSQL) (009-resume-creation)
- TypeScript 5.x (strict mode) + Next.js 15 (App Router), React 18, Axios, TanStack Query v5, React Hook Form, Zod, Shadcn/UI (011-resume-attachment)
- 백엔드 API (S3 또는 로컬 스토리지, 백엔드에서 처리) (011-resume-attachment)
- TypeScript 5.x (strict mode) + Next.js 15 (App Router), TanStack Query v5, Shadcn/UI, Tailwind CSS (012-specify-scripts-bash)
- N/A (Backend API 연동) (012-specify-scripts-bash)
- TypeScript 5.x (strict mode) + Next.js 15 (App Router), React Hook Form, Zod, TanStack Query v5, Shadcn/UI, TailwindCSS (013-user-mypage-profile)
- Backend API (PostgreSQL via Spring Boot) (013-user-mypage-profile)
- TypeScript 5.x (strict mode) + Next.js 15 (App Router), Zustand, TanStack Query v5, React Context API (018-fix-header-avatar)
- Cookies (Secure; SameSite=Strict) + In-memory (Zustand) (018-fix-header-avatar)
- TypeScript 5.x + Next.js 15, Zustand, TanStack Query v5 (019-fix-public-auth-changed)
- localStorage (browser), Zustand (memory) (019-fix-public-auth-changed)

## Project Structure

```
src/
tests/
```

## Commands

npm test && npm run lint

## Code Style

TypeScript 5.x (strict mode): Follow standard conventions

## Recent Changes
- 026-recreation-page: Added TypeScript 5+ (Next.js 16 최소 요구: TS 5.1.0+)
- 024-community-board: Added TypeScript 5.x (strict mode)
- 021-resume-profile-fields: Added TypeScript 5.x (strict mode) + Next.js 16.0.8, React 19.2.1, TailwindCSS, Shadcn/UI, React Hook Form, Zod, TanStack Query v5




<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
