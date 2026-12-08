# Stage 1: Install production dependencies
FROM node:22-alpine AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev


# Stage 2: Production image
FROM node:22-alpine AS production

ENV NODE_ENV=production

WORKDIR /app

# Run the application as a non-root user
COPY --from=dependencies --chown=node:node /app/node_modules ./node_modules

COPY --chown=node:node . .

USER node

EXPOSE 8000

CMD ["node", "index.js"]