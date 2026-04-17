# =========================
# Stage 1: Build Frontend
# =========================
FROM node:20-alpine AS frontend-build

WORKDIR /app/frontend

# Copy frontend package files
COPY Latter_Genrater/package*.json ./

RUN npm install

# Copy full frontend source
COPY Latter_Genrater/ .

# Build frontend
RUN npm run build


# =========================
# Stage 2: Backend
# =========================
FROM node:20-alpine

WORKDIR /app

# -------------------------
# Install backend deps
# -------------------------
COPY Latter_Genrater_Node/package*.json ./backend/
WORKDIR /app/backend
RUN npm install --production

# -------------------------
# Copy backend source
# -------------------------
COPY Latter_Genrater_Node/ .

# -------------------------
# Copy built frontend
# -------------------------
COPY --from=frontend-build /app/frontend/dist ./dist

# Create logs directory
RUN mkdir -p logs

ENV NODE_ENV=production
ENV PORT=3007

EXPOSE 3007

CMD ["node", "server.js"]