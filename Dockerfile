FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --include=dev --no-audit --no-fund
COPY frontend/ ./
ARG VITE_WHATSAPP
ARG VITE_CONTACT_EMAIL
RUN npm run build

FROM caddy:2-alpine
COPY --from=build /app/dist/ /srv/
COPY Caddyfile /etc/caddy/Caddyfile
