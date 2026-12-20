import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

// Statically enforces each workspace package's package.json "exports" map (only "." on slices/contracts
// and 5 subpaths on @edujournal/core) and blocks direct imports of generated/api-types, because bundlers
// and TypeScript can otherwise bypass Node exports via relative paths.
const DEEP_IMPORT_PATTERNS = [
  {
    group: ['@edujournal/contracts/*', '@edujournal/contracts/**'],
    message:
      'Import OpenAPI contracts only from the public @edujournal/contracts entry point.',
  },
  {
    group: ['@edujournal/core/src/*', '@edujournal/core/src/**'],
    message:
      'Import @edujournal/core only via its declared package.json exports entry points.',
  },
  {
    group: ['@edujournal/feature-*/*', '@edujournal/feature-*/**'],
    message:
      'Deep imports into vertical slice internals are forbidden. Import only from @edujournal/feature-<slice>.',
  },
  {
    group: [
      '**/packages/feature-*/src/*',
      '**/packages/feature-*/src/**',
      '**/packages/core/src/*',
      '**/packages/core/src/**',
      '**/packages/contracts/src/*',
      '**/packages/contracts/src/**',
    ],
    message:
      'Cross-package relative path imports bypass package.json exports and are forbidden. Use @edujournal/* packages.',
  },
  {
    group: [
      '**/generated/api-types',
      '**/generated/api-types.*',
      '@/generated/api-types',
      '@/generated/api-types.*',
    ],
    message:
      'Import OpenAPI DTO contracts via @edujournal/contracts (DeepReadonly) rather than generated/api-types directly.',
  },
  {
    group: ['@/core/*', '@/features/*'],
    message:
      'Legacy @/core/* and @/features/* aliases were replaced by @edujournal/* workspace packages.',
  },
];

// ESLint flat config replaces (does not merge) no-restricted-imports per matched block, so every slice
// rule re-spreads DEEP_IMPORT_PATTERNS. Register any new packages/feature-* slice in ALL_FEATURE_PACKAGES.
const ALL_FEATURE_PACKAGES = [
  '@edujournal/feature-appointment',
  '@edujournal/feature-booking',
  '@edujournal/feature-clinic',
  '@edujournal/feature-finance',
  '@edujournal/feature-i18n',
  '@edujournal/feature-journal',
  '@edujournal/feature-landing',
  '@edujournal/feature-management',
  '@edujournal/feature-psychotraumatology',
  '@edujournal/feature-user',
];

function restrictFeatureImports(allowedFeatures, message) {
  const blocked = ALL_FEATURE_PACKAGES.filter(
    (pkg) => !allowedFeatures.includes(pkg)
  );
  return [
    ...DEEP_IMPORT_PATTERNS,
    {
      group: blocked,
      message,
    },
  ];
}

export default defineConfig([
  ...nextVitals,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'reports/**',
    'public/**',
    'apps/*/dist/**',
    'src/generated/**',
    'next-env.d.ts',
  ]),
  {
    name: 'edujournal/global-package-boundaries',
    files: ['**/*.{ts,tsx,js,jsx,mjs,cjs}'],
    rules: {
      // React Compiler advisory rules (reactCompiler is not enabled in next.config.ts)
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/preserve-manual-memoization': 'warn',
      'react-hooks/refs': 'warn',
      'no-restricted-imports': [
        'error',
        {
          patterns: DEEP_IMPORT_PATTERNS,
        },
      ],
    },
  },
  // Intentionally omits DEEP_IMPORT_PATTERNS so @edujournal/contracts remains the sole package permitted
  // to import src/generated/api-types while blocking core, features, and React.
  {
    name: 'edujournal/contracts-leaf-layer',
    files: ['packages/contracts/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@edujournal/core',
                '@edujournal/core/*',
                '@edujournal/feature-*',
                '@edujournal/feature-*/*',
                '**/packages/core/**',
                '**/packages/feature-*/**',
                'react',
                'react-dom',
              ],
              message:
                '@edujournal/contracts is the innermost pure-type leaf package and cannot depend on core, features, or React.',
            },
          ],
        },
      ],
    },
  },
  {
    name: 'edujournal/core-layer',
    files: ['packages/core/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: restrictFeatureImports(
            [],
            '@edujournal/core cannot depend on any vertical feature slice (@edujournal/feature-*).'
          ),
        },
      ],
    },
  },
  // Keeps domain logic, auth handoff, and Node BFF HMAC helpers runnable in Node/Vitest without React/DOM
  // (React UI primitives live exclusively in baseUiCore.tsx -> @edujournal/core/ui).
  {
    name: 'edujournal/core-zero-react-boundary',
    files: [
      'packages/core/src/baseDomainCore.ts',
      'packages/core/src/authGateway.ts',
      'packages/core/src/bffHmac.ts',
      'packages/core/src/index.ts',
    ],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react',
              message:
                'Pure domain/auth/HMAC core modules enforce a Zero-React Boundary.',
            },
            {
              name: 'react-dom',
              message:
                'Pure domain/auth/HMAC core modules enforce a Zero-React Boundary.',
            },
          ],
          patterns: restrictFeatureImports(
            [],
            '@edujournal/core cannot depend on any vertical feature slice (@edujournal/feature-*).'
          ),
        },
      ],
    },
  },
  {
    name: 'edujournal/feature-i18n-shared-leaf',
    files: ['packages/feature-i18n/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: restrictFeatureImports(
            [],
            '@edujournal/feature-i18n is a shared locale leaf and cannot import sibling feature slices.'
          ),
        },
      ],
    },
  },
  // Dual-App Zero-Trust boundary for apps/landing: restricts imports to @edujournal/core/auth-gateway
  // and keeps unauthenticated landing bundles free of domain DTOs, CRUD clients, dashboard UI, and server HMAC code.
  {
    name: 'edujournal/feature-landing-zero-trust',
    files: ['packages/feature-landing/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@edujournal/contracts',
              message:
                '@edujournal/feature-landing is a Zero-Trust public gateway and cannot import domain DTO contracts.',
            },
            {
              name: '@edujournal/core/domain',
              message:
                '@edujournal/feature-landing cannot import BaseApiService/domain core.',
            },
            {
              name: '@edujournal/core/ui',
              message:
                '@edujournal/feature-landing cannot import dashboard UI core.',
            },
            {
              name: '@edujournal/core/bff-hmac',
              message:
                '@edujournal/feature-landing cannot import server BFF HMAC helpers.',
            },
          ],
          patterns: restrictFeatureImports(
            [],
            '@edujournal/feature-landing is a Zero-Trust public gateway and cannot import other feature slices.'
          ),
        },
      ],
    },
  },
  // 3-tier feature composition DAG: feature-i18n (shared leaf) <- leaf slices <- feature-booking (mid orchestrator)
  // <- feature-clinic (top-level orchestrator, intentionally omitted here so it can compose approved slices via public barrels only).
  {
    name: 'edujournal/leaf-feature-slices',
    files: [
      'packages/feature-appointment/**/*.{ts,tsx}',
      'packages/feature-finance/**/*.{ts,tsx}',
      'packages/feature-journal/**/*.{ts,tsx}',
      'packages/feature-management/**/*.{ts,tsx}',
      'packages/feature-psychotraumatology/**/*.{ts,tsx}',
      'packages/feature-user/**/*.{ts,tsx}',
    ],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: restrictFeatureImports(
            ['@edujournal/feature-i18n'],
            'Leaf vertical slices cannot import sibling feature slices (only @edujournal/feature-i18n is shared).'
          ),
        },
      ],
    },
  },
  {
    name: 'edujournal/feature-booking-orchestrator',
    files: ['packages/feature-booking/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: restrictFeatureImports(
            ['@edujournal/feature-appointment', '@edujournal/feature-i18n'],
            '@edujournal/feature-booking may only compose @edujournal/feature-appointment and @edujournal/feature-i18n.'
          ),
        },
      ],
    },
  },
]);
