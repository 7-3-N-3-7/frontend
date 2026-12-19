/**
 * ============================================================================
 * @edujournal/contracts — Single Source of Truth Read-Only DTO Contracts
 * ============================================================================
 * Wraps the OpenAPI 3.0.1 types generated from Spring Boot (`src/generated/api-types.ts`)
 * with recursive `DeepReadonly<T>` immutability so vertical slices can only
 * exchange immutable read-only DTO contracts across package boundaries.
 */

import type {
  components,
  operations,
  paths,
} from "../../../src/generated/api-types";

export type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends ReadonlyArray<infer U>
    ? ReadonlyArray<DeepReadonly<U>>
    : T extends object
      ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
      : T;

export type ApiSchemas = components["schemas"];

export type ReadonlySchema<K extends keyof ApiSchemas> = DeepReadonly<
  ApiSchemas[K]
>;

export type { components, operations, paths };
