import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  transpilePackages: [
    "@edujournal/contracts",
    "@edujournal/core",
    "@edujournal/feature-appointment",
    "@edujournal/feature-booking",
    "@edujournal/feature-clinic",
    "@edujournal/feature-finance",
    "@edujournal/feature-i18n",
    "@edujournal/feature-journal",
    "@edujournal/feature-landing",
    "@edujournal/feature-management",
    "@edujournal/feature-psychotraumatology",
    "@edujournal/feature-user",
  ],
  // Fix WebSocket (HMR) connection errors for custom local domains
  // @ts-ignore - Some TS versions might not have this typed yet
  allowedDevOrigins: [
    'platform.localhost',
    '127.0.0.1.nip.io',
    'platform.127.0.0.1.nip.io',
    '157.180.43.151.nip.io',
    'platform.157.180.43.151.nip.io',
    '127.0.0.1',
    'localhost',
  ],
};

export default withNextIntl(nextConfig);
