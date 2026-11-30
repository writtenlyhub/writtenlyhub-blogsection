FROM node:22-bookworm-slim AS base

FROM base AS deps
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm ci

FROM deps AS builder
WORKDIR /app

# Copy application source
COPY . .

# Disable Next.js telemetry
ENV NEXT_TELEMETRY_DISABLED 1

ARG NEXT_PUBLIC_RECAPTCHA_SITE_KEY
ENV NEXT_PUBLIC_RECAPTCHA_SITE_KEY=$NEXT_PUBLIC_RECAPTCHA_SITE_KEY

# Provide a dummy DATABASE_URI during build. 
# We verified Next.js safely logs a DB error but still finishes compilation.
ENV DATABASE_URI="postgresql://dummy:dummy@localhost:5432/dummy"
ENV PAYLOAD_SECRET="dummy-secret-for-build-only"

RUN npm run build

FROM deps AS migrator
WORKDIR /app

# Copy application source
COPY . .

# The migrator stage contains the full node_modules and source code.
# It does NOT run the Next.js build, making it lightweight for running CLI tasks.
CMD ["npm", "run", "payload:migrate"]

FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

# Security: Don't run production as root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Ensure local media storage directory exists and is writable
RUN mkdir -p /app/public/media && chown nextjs:nodejs /app/public/media

# Copy standalone output and static files
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Note: migrations are NOT run here. They are executed explicitly via the migrator service.
CMD ["node", "server.js"]
