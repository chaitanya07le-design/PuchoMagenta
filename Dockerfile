FROM node:20-alpine

# ─── Build frontend ────────────────────────────────────────
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json* ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# ─── Install backend ───────────────────────────────────────
WORKDIR /app/backend
COPY backend/package.json backend/package-lock.json* ./
RUN npm ci --production
COPY backend/ ./

# Frontend dist is at /app/frontend/dist
# Backend expects it at ../../frontend/dist from src/app.js
# i.e. /app/backend/src/app.js → /app/frontend/dist ✅

EXPOSE 3001

ENV NODE_ENV=production
CMD ["node", "src/app.js"]