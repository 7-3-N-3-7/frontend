FROM node:22-alpine

WORKDIR /workspace/frontend

# Install Chromium and Noto fonts for headless Playwright BDD & visual baseline execution
RUN apk add --no-cache chromium font-noto font-noto-emoji
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
ENV PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium-browser

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json ./
COPY apps/landing/package.json ./apps/landing/package.json
COPY apps/dashboard/package.json ./apps/dashboard/package.json
COPY packages/contracts/package.json ./packages/contracts/package.json
COPY packages/core/package.json ./packages/core/package.json
COPY packages/feature-appointment/package.json ./packages/feature-appointment/package.json
COPY packages/feature-booking/package.json ./packages/feature-booking/package.json
COPY packages/feature-clinic/package.json ./packages/feature-clinic/package.json
COPY packages/feature-finance/package.json ./packages/feature-finance/package.json
COPY packages/feature-i18n/package.json ./packages/feature-i18n/package.json
COPY packages/feature-journal/package.json ./packages/feature-journal/package.json
COPY packages/feature-landing/package.json ./packages/feature-landing/package.json
COPY packages/feature-management/package.json ./packages/feature-management/package.json
COPY packages/feature-psychotraumatology/package.json ./packages/feature-psychotraumatology/package.json
COPY packages/feature-user/package.json ./packages/feature-user/package.json
RUN npm ci

COPY . .
COPY --from=specs . /workspace/specs
COPY --from=controlplane sdlc /workspace/sdlc
COPY --from=controlplane sdlc.config.json /workspace/sdlc.config.json

# Next.js telemetry is disabled
ENV NEXT_TELEMETRY_DISABLED=1

# 1. Verify OpenAPI TypeScript contract parity against backend specs
# 2. Enforce strict ESLint vertical-slice package boundaries (hard blocking gate)
# 3. Run Vitest unit tests with 100% coverage gate and publish HTML report to public/frontend-coverage/
# 4. Build the Next.js app (so self-contained UI Playwright BDD runs against the compiled production build)
# 5. Run unified self-contained Cucumber BDD suite (API + UI + Visual Regression) and publish report to public/frontend-cucumber/
RUN npm run check:api-types

RUN npm run lint

RUN npm run test:coverage && \
    mkdir -p public/frontend-coverage public/frontend-cucumber && \
    cp -r coverage/* public/frontend-coverage/ && \
    touch public/frontend-cucumber/index.html public/frontend-cucumber/cucumber-report.html

RUN npm run build

RUN BDD_SELF_CONTAINED=true npm run test:bdd && \
    cp reports/cucumber-report.html public/frontend-cucumber/index.html && \
    cp reports/cucumber-report.html public/frontend-cucumber/cucumber-report.html

# Set the port to 3000
EXPOSE 3000

COPY entrypoint-secrets.sh /entrypoint-secrets.sh
RUN sed -i 's/\r$//' /entrypoint-secrets.sh && chmod +x /entrypoint-secrets.sh

# Start the application
ENTRYPOINT ["/entrypoint-secrets.sh"]
CMD ["npm", "start"]
