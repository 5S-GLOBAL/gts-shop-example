# syntax=docker.io/docker/dockerfile:1

ARG NEXT_PUBLIC_TYPESENSE_KEY
ARG NEXT_PUBLIC_TYPESENSE_HOST
ARG NEXT_PUBLIC_TYPESENSE_PORT
ARG NEXT_PUBLIC_TYPESENSE_SCHEME
ARG NEXT_PUBLIC_CDN_URL
ARG NEXT_PUBLIC_DADATA_TOKEN
ARG NEXT_PUBLIC_SITE_URL

FROM node:lts-alpine AS base

# 1. Install dependencies only when needed
FROM base AS deps

# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Copy root package.json and lockfile
COPY package.json package-lock.json* ./

# Copy the SITE package.json
COPY apps/web/package.json ./apps/web/package.json

RUN npm ci

# 2. Rebuild the source code only when needed
FROM base AS builder
RUN apk add --no-cache libc6-compat

WORKDIR /app

ARG NEXT_PUBLIC_TYPESENSE_KEY
ARG NEXT_PUBLIC_TYPESENSE_HOST
ARG NEXT_PUBLIC_TYPESENSE_PORT
ARG NEXT_PUBLIC_TYPESENSE_SCHEME
ARG NEXT_PUBLIC_CDN_URL
ARG NEXT_PUBLIC_DADATA_TOKEN
ARG NEXT_PUBLIC_SITE_URL

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN cat > ./apps/web/.env.local <<EOF
NEXT_PUBLIC_TYPESENSE_KEY=${NEXT_PUBLIC_TYPESENSE_KEY}
NEXT_PUBLIC_TYPESENSE_HOST=${NEXT_PUBLIC_TYPESENSE_HOST}
NEXT_PUBLIC_TYPESENSE_PORT=${NEXT_PUBLIC_TYPESENSE_PORT}
NEXT_PUBLIC_TYPESENSE_SCHEME=${NEXT_PUBLIC_TYPESENSE_SCHEME}
NEXT_PUBLIC_CDN_URL=${NEXT_PUBLIC_CDN_URL}
NEXT_PUBLIC_DADATA_TOKEN=${NEXT_PUBLIC_DADATA_TOKEN}
NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
EOF

RUN npm install -g corepack
RUN npm run build --  --filter=@shop/web

# 3. Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/public ./apps/web/public
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.env.local ./apps/web/.env.local

USER nextjs

EXPOSE 3000

ENV PORT=3000

CMD HOSTNAME="0.0.0.0" node apps/web/server.js
