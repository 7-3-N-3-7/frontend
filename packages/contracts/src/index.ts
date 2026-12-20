/**
 * ============================================================================
 * @edujournal/contracts — Single Source of Truth Read-Only DTO Contracts
 * ============================================================================
 * Wraps the OpenAPI 3.0.1 types generated from Spring Boot (`src/generated/api-types.ts`)
 * with recursive `DeepReadonly<T>` immutability so vertical slices can only
 * exchange immutable read-only DTO contracts across package boundaries.
 */

// Sole authorized gateway to generated OpenAPI types (enforced by eslint.config.mjs);
// type-only import keeps zero runtime footprint in browser bundles.
import type {
  components,
  operations,
  paths,
} from "../../../src/generated/api-types";

/**
 * Recursive compile-time immutability wrapper for cross-slice DTOs.
 * - Functions are matched before `object` so call signatures are preserved
 *   (`never[]` args / `unknown` return matches any function without `any`).
 * - `ReadonlyArray` freezes both mutable `T[]` and `readonly T[]` elements recursively.
 * - Homomorphic `{ readonly [K in keyof T] }` preserves `?` optionality and distributes over unions.
 */
export type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends ReadonlyArray<infer U>
    ? ReadonlyArray<DeepReadonly<U>>
    : T extends object
      ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
      : T;

/** OpenAPI `components.schemas` registry synced with Spring Boot (`npm run check:api-types`). */
export type ApiSchemas = components["schemas"];

/**
 * Looks up a generated OpenAPI DTO by schema name (failing `tsc` on renames)
 * and wraps it in `DeepReadonly` to enforce cross-slice immutability.
 */
export type ReadonlySchema<K extends keyof ApiSchemas> = DeepReadonly<
  ApiSchemas[K]
>;

// Re-exported for endpoint path/operation typing without bypassing @edujournal/contracts.
export type { components, operations, paths };
