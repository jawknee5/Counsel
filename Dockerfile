FROM node:22-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build
RUN npm run check:custom-case && npm run check:extract && npm run check:npc-guides && npm run check:redesign && npm run check:atmosphere && npm run check:cutscenes && npm run check:branches && npm run check:campaigns

FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/tesseract.js ./node_modules/tesseract.js
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/tesseract.js-core ./node_modules/tesseract.js-core
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/regenerator-runtime ./node_modules/regenerator-runtime
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/bmp-js ./node_modules/bmp-js
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/idb-keyval ./node_modules/idb-keyval
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/is-url ./node_modules/is-url
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/node-fetch ./node_modules/node-fetch
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/wasm-feature-detect ./node_modules/wasm-feature-detect
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/zlibjs ./node_modules/zlibjs

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
