# =========================
# Build stage
# =========================
FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --ignore-scripts \
  && npm cache clean --force
ENV NEXT_TELEMETRY_DISABLED=1
COPY . .

RUN npm run build \
  && rm -rf .next/cache \
  && npm prune --omit=dev

# =========================
# Runtime stage
# =========================
FROM node:24-alpine AS runner

RUN apk add --no-cache bash curl \
  && rm -rf /var/cache/apk/*

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

ENV NODE_OPTIONS="--max-old-space-size=384"

# Copy minimal runtime artifacts
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.mjs ./next.config.mjs

EXPOSE 3000

# Healthcheck untuk auto-restart / rollback
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD curl -f http://localhost:3000 || exit 1

CMD ["npm", "start"]
