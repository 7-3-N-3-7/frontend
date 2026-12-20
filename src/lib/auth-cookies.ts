// Derive secure flag from NEXTAUTH_URL before NODE_ENV so local HTTP production builds do not drop __Secure- cookies.
const useSecureCookies = process.env.NEXTAUTH_URL
  ? process.env.NEXTAUTH_URL.startsWith('https://')
  : process.env.NODE_ENV === 'production';

export const sessionCookieName = `${useSecureCookies ? '__Secure-' : ''}next-auth.session-token`;

// Share the session cookie across <domain> and platform.<domain> via .<bareDomain>; omit Domain on loopback hosts per RFC 6265.
function resolveCookieDomain(): string | undefined {
  if (process.env.NEXTAUTH_COOKIE_DOMAIN) {
    return process.env.NEXTAUTH_COOKIE_DOMAIN;
  }
  const nextAuthUrl = process.env.NEXTAUTH_URL;
  if (!nextAuthUrl) {
    return undefined;
  }
  try {
    const { hostname } = new URL(nextAuthUrl);
    if (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '0.0.0.0' ||
      hostname === '[::1]'
    ) {
      return undefined;
    }
    const bareDomain = hostname.replace(/^platform\./i, '');
    return bareDomain.includes('.') ? `.${bareDomain}` : undefined;
  } catch {
    return undefined;
  }
}

const resolvedCookieDomain = resolveCookieDomain();

// HttpOnly prevents JS token access; SameSite=Lax supports top-level OIDC redirects while mitigating CSRF.
export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  path: '/',
  secure: useSecureCookies,
  ...(resolvedCookieDomain ? { domain: resolvedCookieDomain } : {}),
};

