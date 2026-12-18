import crypto from 'node:crypto';
import { afterEach, describe, expect, it } from 'vitest';
import {
  buildBffAuthCanonicalPayload,
  signBffAuthHeaders,
  stripPasswordFromUserBody,
} from './bffHmac';

describe('bffHmac (BFF X-Auth-* HMAC-SHA256 signing & payload sanitization)', () => {
  const originalSecret = process.env.BFF_HMAC_SECRET;

  afterEach(() => {
    if (originalSecret === undefined) {
      delete process.env.BFF_HMAC_SECRET;
    } else {
      process.env.BFF_HMAC_SECRET = originalSecret;
    }
  });

  it('builds the exact canonical pipe-delimited payload with empty strings for optional fields', () => {
    expect(
      buildBffAuthCanonicalPayload(
        {
          userUuid: '11111111-1111-1111-1111-111111111111',
          username: 'bo_jensen',
          fullName: 'Dr. Bo Jensen',
          email: 'bo@klinik.dk',
          roles: 'THERAPIST,CLIENT',
        },
        '1700000000'
      )
    ).toBe(
      '11111111-1111-1111-1111-111111111111|bo_jensen|Dr. Bo Jensen|bo@klinik.dk|THERAPIST,CLIENT|1700000000'
    );

    expect(buildBffAuthCanonicalPayload({}, '1700000001')).toBe('|||||1700000001');
  });

  it('signs X-Auth-* headers with lowercase hex HMAC-SHA256 matching the shared backend contract', () => {
    const secret = 'shared-bff-hmac-secret-32-bytes-minimum';
    const identity = {
      userUuid: 'user-uuid-42',
      username: 'anders_sand',
      fullName: 'Anders Sand',
      email: 'anders@sand.dk',
      roles: 'CLIENT',
    };
    const nowMs = 1_760_000_123_999;
    const expectedTimestamp = '1760000123';
    const expectedPayload = `user-uuid-42|anders_sand|Anders Sand|anders@sand.dk|CLIENT|${expectedTimestamp}`;
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(expectedPayload, 'utf8')
      .digest('hex');

    const result = signBffAuthHeaders(identity, `  ${secret}  `, nowMs);
    expect(result).toEqual({
      'X-Auth-Timestamp': expectedTimestamp,
      'X-Auth-Signature': expectedSignature,
    });
    expect(result?.['X-Auth-Signature']).toMatch(/^[a-f0-9]{64}$/);
  });

  it('reads BFF_HMAC_SECRET from process.env by default and returns null when missing or blank', () => {
    delete process.env.BFF_HMAC_SECRET;
    expect(signBffAuthHeaders({ userUuid: 'u-1' })).toBeNull();
    expect(signBffAuthHeaders({ userUuid: 'u-1' }, '')).toBeNull();
    expect(signBffAuthHeaders({ userUuid: 'u-1' }, '   \t\n  ')).toBeNull();

    process.env.BFF_HMAC_SECRET = 'env-provided-hmac-secret';
    const signed = signBffAuthHeaders({ userUuid: 'u-1', roles: 'ADMIN' });
    expect(signed).not.toBeNull();
    expect(signed?.['X-Auth-Timestamp']).toMatch(/^\d+$/);
    expect(signed?.['X-Auth-Signature']).toMatch(/^[a-f0-9]{64}$/);

    const expected = crypto
      .createHmac('sha256', 'env-provided-hmac-secret')
      .update(`u-1||||ADMIN|${signed?.['X-Auth-Timestamp']}`, 'utf8')
      .digest('hex');
    expect(signed?.['X-Auth-Signature']).toBe(expected);
  });

  it('strips password from JSON user objects while leaving non-password or non-JSON bodies intact', () => {
    expect(stripPasswordFromUserBody(undefined)).toBeUndefined();
    expect(stripPasswordFromUserBody('')).toBe('');

    const withPassword = JSON.stringify({
      username: 'bo_jensen',
      password: 'PlaintextPassword123!',
      role: 'THERAPIST',
      email: 'bo@klinik.dk',
    });
    const sanitized = stripPasswordFromUserBody(withPassword);
    expect(JSON.parse(sanitized!)).toEqual({
      username: 'bo_jensen',
      role: 'THERAPIST',
      email: 'bo@klinik.dk',
    });

    const withoutPassword = JSON.stringify({ username: 'clean_user', role: 'CLIENT' });
    expect(stripPasswordFromUserBody(withoutPassword)).toBe(withoutPassword);

    expect(stripPasswordFromUserBody('[{"password":"x"}]')).toBe('[{"password":"x"}]');
    expect(stripPasswordFromUserBody('null')).toBe('null');
    expect(stripPasswordFromUserBody('{not-valid-json')).toBe('{not-valid-json');
  });
});
