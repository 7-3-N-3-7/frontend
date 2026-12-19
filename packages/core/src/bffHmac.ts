import crypto from 'node:crypto';

export interface BffAuthIdentityHeaders {
  readonly userUuid?: string;
  readonly username?: string;
  readonly fullName?: string;
  readonly email?: string;
  readonly roles?: string;
}

export interface BffHmacSignatureHeaders {
  readonly 'X-Auth-Timestamp': string;
  readonly 'X-Auth-Signature': string;
}

/**
 * Builds the canonical HMAC-SHA256 signing payload shared between the Next.js BFF
 * and Spring Boot's BffAuthHeaderVerificationFilter:
 * `${uuid}|${username}|${fullName}|${email}|${roles}|${timestamp}`
 */
export function buildBffAuthCanonicalPayload(
  identity: BffAuthIdentityHeaders,
  timestamp: string
): string {
  const uuid = identity.userUuid ?? '';
  const username = identity.username ?? '';
  const fullName = identity.fullName ?? '';
  const email = identity.email ?? '';
  const roles = identity.roles ?? '';
  return `${uuid}|${username}|${fullName}|${email}|${roles}|${timestamp}`;
}

/**
 * Signs verified BFF X-Auth-* identity headers with HMAC-SHA256 using the shared
 * `BFF_HMAC_SECRET`. Returns `null` when no secret is configured.
 */
export function signBffAuthHeaders(
  identity: BffAuthIdentityHeaders,
  secret: string | undefined = process.env.BFF_HMAC_SECRET,
  nowMs: number = Date.now()
): BffHmacSignatureHeaders | null {
  const trimmedSecret = secret?.trim();
  if (!trimmedSecret) {
    return null;
  }
  const timestamp = String(Math.floor(nowMs / 1000));
  const canonicalPayload = buildBffAuthCanonicalPayload(identity, timestamp);
  const signature = crypto
    .createHmac('sha256', trimmedSecret)
    .update(canonicalPayload, 'utf8')
    .digest('hex');
  return {
    'X-Auth-Timestamp': timestamp,
    'X-Auth-Signature': signature,
  };
}

/**
 * Removes any `password` field from JSON user mutation payloads before forwarding
 * to the Spring Boot `business-db` backend so plaintext passwords are never sent
 * outside Keycloak IAM.
 */
export function stripPasswordFromUserBody(
  rawBody: string | undefined
): string | undefined {
  if (!rawBody) {
    return rawBody;
  }
  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && 'password' in parsed) {
      const sanitized = { ...(parsed as Record<string, unknown>) };
      delete sanitized.password;
      return JSON.stringify(sanitized);
    }
    return rawBody;
  } catch {
    return rawBody;
  }
}
