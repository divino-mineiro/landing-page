# ERP Divino — Landing page + API

```
Visitante ──HTTPS──▶ Cloudflare (WAF, rate limit, Turnstile, CDN)
                      ├─ seudominio.com.br      → Cloudflare Pages (React + TS + Tailwind)
                      └─ api.seudominio.com.br  → Cloudflare Tunnel → API Java 17 → PostgreSQL
```

O servidor da API **não abre nenhuma porta para a internet**: o `cloudflared` cria uma conexão de saída até o Cloudflare, e todo o tráfego público passa pela borda.

## Estrutura

| Pasta | O que é |
|---|---|
| `frontend/` | Landing em React 19 + TypeScript + Tailwind CSS v4 (Vite). Textos, planos, segmentos, integrações e depoimentos em `src/content.ts`. |
| `backend/` | API Spring Boot 3.5 · Java 17 · Maven · PostgreSQL · Flyway. |
| `docker-compose.yml` | Postgres + API + Cloudflare Tunnel. |
| `infra/cloudflared/` | Configuração do túnel por arquivo (alternativa ao token). |
| `.github/workflows/ci.yml` | Testa a API, compila a landing e publica no Cloudflare Pages. |

## Rodar localmente

Pré-requisitos: Node 20+, JDK 17+, Maven 3.9+, PostgreSQL 14+.

```bash
# 1. Banco
createuser erp_divino -P            # senha: erp_divino
createdb erp_divino -O erp_divino

# 2. API (porta 8080; cria a tabela sozinha via Flyway)
cd backend
mvn spring-boot:run

# 3. Landing (porta 5173; /api é redirecionado para a 8080)
cd frontend
npm install
npm run dev
```

Testes da API: `mvn test` (não precisa de banco).

## API

`POST /api/leads`

```json
{ "name": "Ana Lima", "email": "ana@loja.com.br", "phone": "(11) 98765-4321",
  "company": "Loja da Ana", "companySize": "6 a 20 pessoas", "segment": "Comércio e varejo",
  "currentSystem": "Planilha / caderno", "monthlyRevenue": "R$ 30 a 100 mil/mês",
  "intent": "trial", "message": "",
  "website": "", "turnstileToken": "..." }
```

| Resposta | Quando |
|---|---|
| `201 {"id": "..."}` | Lead salvo (a landing então abre o WhatsApp com mensagem pronta) |
| `400 {"message", "fields"}` | Validação (mensagens em português, por campo) ou Turnstile inválido |
| `429` | Mais de `LEADS_PER_MINUTE` envios por IP em 1 minuto |
| `202 {}` | Honeypot preenchido (bot): não salva, mas finge sucesso |

`GET /actuator/health` — health check (liveness/readiness).

Obrigatórios: nome, e-mail, WhatsApp, empresa, segmento e tamanho da equipe. `intent` é `trial` (teste grátis) ou `demo` (demonstração).

Para ver os leads que querem teste grátis:

```sql
SELECT created_at, name, company, phone, segment, company_size, current_system, monthly_revenue
FROM leads WHERE intent = 'trial' AND status = 'NOVO' ORDER BY created_at DESC;
```

A API grava IP real (`CF-Connecting-IP`), país (`CF-IPCountry`) e user agent de cada lead.

### Variáveis de ambiente da API

| Variável | Padrão | |
|---|---|---|
| `DB_URL` | `jdbc:postgresql://localhost:5432/erp_divino` | |
| `DB_USER` / `DB_PASSWORD` | `erp_divino` | |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://localhost:4173` | domínios da landing, separados por vírgula |
| `TURNSTILE_SECRET` | vazio (desligado) | secret key do Turnstile |
| `LEADS_PER_MINUTE` | `5` | limite por IP |
| `PORT` | `8080` | |

### Variáveis da landing (build)

| Variável | |
|---|---|
| `VITE_API_URL` | ex.: `https://api.seudominio.com.br` (vazio = mesma origem) |
| `VITE_TURNSTILE_SITE_KEY` | site key do Turnstile (vazio = widget não aparece) |

## Produção com Cloudflare

### 1. DNS e SSL
1. Adicione o domínio no Cloudflare e troque os nameservers no registro.br.
2. **SSL/TLS → Overview:** modo **Full (strict)**.
3. **SSL/TLS → Edge Certificates:** ligue *Always Use HTTPS*, *Automatic HTTPS Rewrites*, *TLS 1.3*, mínimo TLS 1.2 e HSTS.

### 2. Landing no Cloudflare Pages
```bash
cd frontend
VITE_API_URL=https://api.seudominio.com.br VITE_TURNSTILE_SITE_KEY=0x... npm run build
npx wrangler pages deploy        # usa wrangler.jsonc
```
Depois, em **Pages → erp-divino → Custom domains**, aponte `seudominio.com.br` e `www`.
Ou conecte o repositório no GitHub e deixe o `ci.yml` publicar a cada push na `main` (secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`; variables `VITE_API_URL` e `VITE_TURNSTILE_SITE_KEY`).

Os cabeçalhos de segurança (CSP, HSTS, X-Frame-Options…) e o cache de longo prazo dos assets estão em `frontend/public/_headers`. **Troque `api.seudominio.com.br` na CSP pelo domínio real.**

### 3. API pelo Cloudflare Tunnel
1. **Zero Trust → Networks → Tunnels → Create tunnel** (tipo Cloudflared), nome `erp-divino`.
2. Copie o token. Em *Public hostname*: `api.seudominio.com.br` → `HTTP` → `api:8080`.
3. No servidor:
   ```bash
   cp .env.example .env   # preencha senha do banco, CORS, Turnstile e token do túnel
   docker compose up -d --build
   ```

### 4. Turnstile (anti-bot do formulário)
**Turnstile → Add widget**, domínio `seudominio.com.br`, modo *Managed*. A **site key** vai em `VITE_TURNSTILE_SITE_KEY` (landing) e a **secret key** em `TURNSTILE_SECRET` (API).

### 5. WAF e rate limiting
**Security → WAF:**
- **Rate limiting rule** — expressão:
  `(http.host eq "api.seudominio.com.br" and http.request.uri.path eq "/api/leads" and http.request.method eq "POST")`
  → 5 requisições / 1 minuto por IP → *Block* por 10 minutos.
- **Custom rule** — bloquear tudo na API que não seja o formulário nem o health check:
  `(http.host eq "api.seudominio.com.br" and not http.request.uri.path in {"/api/leads" "/actuator/health"})` → *Block*.
- *(Opcional)* **Custom rule** — desafiar envios de fora do Brasil:
  `(http.host eq "api.seudominio.com.br" and ip.geoip.country ne "BR")` → *Managed Challenge*.
- **Security → Bots:** ligue *Bot Fight Mode*.
- **Managed rules:** ative o *Cloudflare Managed Ruleset*, se o plano permitir.

### 6. Backup do banco
```bash
docker compose exec db pg_dump -U erp_divino erp_divino | gzip > backup-$(date +%F).sql.gz
```

## Antes de publicar
- [ ] Ajustar textos, preços (são **exemplos**), WhatsApp e e-mail em `frontend/src/content.ts`
- [ ] Conferir a lista de **integrações** em `content.ts` — deixe só as que o sistema realmente tem
- [ ] Adicionar **depoimentos e logos reais** (com autorização) em `testimonials` e `clientLogos`; enquanto vazios, a seção fica escondida
- [ ] Definir quem libera o acesso do teste grátis quando o lead chamar no WhatsApp
- [ ] Trocar `seudominio.com.br` em `_headers`, `.env` e `infra/cloudflared/config.yml`
- [ ] Senha forte em `DB_PASSWORD`
- [ ] Turnstile configurado nas duas pontas
- [ ] Regras de WAF/rate limit criadas
