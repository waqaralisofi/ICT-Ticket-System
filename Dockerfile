# Multi-stage Dockerfile for Smart Level Technical Operations Platform
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package.json bun.lock* package-lock.json* ./
RUN npm install

# Copy source files
COPY . .

# Build frontend and bundled backend server (dist/ and dist/server.cjs)
ENV NODE_ENV=production
RUN npm run build

# Production runtime container
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Copy only production dependencies and built output
COPY package.json ./
RUN npm install --omit=dev

COPY --from=builder /app/dist ./dist

EXPOSE 3000

# Start production server
CMD ["node", "dist/server.cjs"]
