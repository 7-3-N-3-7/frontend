/**
 * @edujournal/core — Public universal core entry point (Zero-React Boundary).
 * For React UI hooks & components, import from `@edujournal/core/ui`.
 * For server-side BFF HMAC signing, import from `@edujournal/core/bff-hmac`.
 */

// Note: bffHmac.ts uses node:crypto and is intentionally excluded from this root barrel to keep client bundles browser-safe.
export * from "./baseDomainCore";
export * from "./authGateway";
