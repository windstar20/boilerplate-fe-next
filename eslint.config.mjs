import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettierConfig from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
import prettierPlugin from 'eslint-plugin-prettier';
import unusedImportsPlugin from 'eslint-plugin-unused-imports';
import { defineConfig, globalIgnores } from "eslint/config";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // Prettier 연동 및 import 순서 규칙
  {
    files: ['**/*.{js,ts,jsx,tsx}'],
    plugins: {
      prettier: prettierPlugin,
      import: importPlugin,
      'unused-imports': unusedImportsPlugin,
    },
    rules: {
      'prettier/prettier': 'error',
      semi: ['error', 'always'],
      '@typescript-eslint/semi': ['error', 'always'],

      'unused-imports/no-unused-imports': 'error',

      'react-hooks/rules-of-hooks': 'error',
      'react/no-unescaped-entities': 'off',
      'react-hooks/exhaustive-deps': 'warn',

      '@next/next/no-page-custom-font': 'off',

      // Import 순서 규칙 (Constitution 준수)
      'import/order': [
        'error',
        {
          groups: [
            'builtin',      // Node.js 내장 모듈 (fs, path 등)
            'external',     // 외부 라이브러리 (react, next 등)
            'internal',     // 내부 모듈 (@/shared, @/features 등)
            ['parent', 'sibling'], // 상대 경로 (./, ../)
            'index',
            'object',
            'type',         // 타입 전용 import
          ],
          pathGroups: [
            { pattern: '@/app/**', group: 'internal', position: 'before' },
            { pattern: '@/widgets/**', group: 'internal', position: 'before' },
            { pattern: '@/features/**', group: 'internal', position: 'before' },
            { pattern: '@/entities/**', group: 'internal', position: 'before' },
            { pattern: '@/shared/**', group: 'internal', position: 'after' },
          ],
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
    },
  },
  // ✅ Prettier 규칙 오버라이드
  prettierConfig,

  {
    ignores: [
      'node_modules/**',
      '.windsurf/**',
      'specs/**',
      'playwright-report/**',
      'test-results/**',
    ],
  },
]);

export default eslintConfig;
