# ERP Divino — landing React e Vite

No Railway, use a raiz / e o Dockerfile padrão. Deixe os comandos de build e início sem substituições. O Node compila frontend/dist e o Caddy serve apenas os arquivos estáticos na porta PORT. Healthcheck em /. Não conecte o banco do ERP.

Configure VITE_WHATSAPP com o número comercial incluindo 55 e DDD, só dígitos, e/ou VITE_CONTACT_EMAIL com o e-mail público. Refaça o build depois de alterar. Sem um canal válido a seção de contato fica indisponível. Confira os dois botões de contato antes de divulgar. Revise também os preços, depoimentos e promessas comerciais em frontend/src/content.ts.

O visitante confirma o envio no WhatsApp ou no cliente de e-mail. A página não grava leads nem cria contas de teste automaticamente. As variáveis VITE_ são públicas.

Para desenvolvimento entre em frontend, use Node 24, execute npm ci e npm run dev. Para validar use npm run lint e npm run build.
