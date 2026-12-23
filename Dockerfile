FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --include=dev --no-audit --no-fund
COPY frontend/ ./
ARG VITE_WHATSAPP
ARG VITE_CONTACT_EMAIL
ARG VITE_CHECKOUT_PRO_URL
ARG VITE_API_URL
ARG VITE_GOOGLE_TAG
ARG VITE_META_PIXEL
RUN npm run build

# Caddy serve o site; um Node pequeno (sem dependências) recebe o formulário e envia pelo Resend.
FROM caddy:2-alpine AS caddy

FROM node:24-alpine
COPY --from=caddy /usr/bin/caddy /usr/bin/caddy
COPY --from=build /app/dist/ /srv/
COPY Caddyfile /etc/caddy/Caddyfile
COPY server/contato.mjs /app/contato.mjs
USER node
CMD ["sh", "-c", "node /app/contato.mjs & exec caddy run --config /etc/caddy/Caddyfile --adapter caddyfile"]
