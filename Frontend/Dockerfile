# Stage 1: Build React application
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

ARG VITE_BACKEND_API_URL
ARG VITE_TMDB_API_KEY

ENV VITE_BACKEND_API_URL=$VITE_BACKEND_API_URL
ENV VITE_TMDB_API_KEY=$VITE_TMDB_API_KEY

RUN npm run build


# Stage 2: Serve using Nginx
FROM nginx:alpine AS production

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]