# ERP Divino — landing React e Vite

No Railway, use a raiz / e o Dockerfile padrão. Deixe os comandos de build e início sem substituições. O Node compila frontend/dist; no container, o Caddy serve o site na porta PORT e repassa POST /api/contato para um Node pequeno (server/contato.mjs, sem dependências) que envia o formulário por e-mail pelo Resend. Healthcheck em /. Não conecte o banco do ERP.

Configure VITE_WHATSAPP com o número comercial incluindo 55 e DDD, só dígitos, e/ou VITE_CONTACT_EMAIL com o e-mail público. Refaça o build depois de alterar. Sem um canal válido a seção de contato fica indisponível. Confira os dois botões de contato antes de divulgar. Revise também os preços, depoimentos e promessas comerciais em frontend/src/content.ts.

Formulário de contato (variáveis do serviço, não VITE_, nunca no front):
- RESEND_API_KEY: chave do Resend. Sem ela o formulário responde que o envio ainda não está ativo e mostra o e-mail.
- CONTACT_TO: quem recebe o que não tem destino próprio ("Outro assunto"). Padrão contato@divinoerp.com.br.
- CONTACT_TO_VENDAS: quem recebe demonstração, planos e o formulário das páginas de venda (/pro). Sem ela, vai para CONTACT_TO. Aceita mais de um, separados por vírgula.
- CONTACT_FROM: remetente num domínio verificado no Resend (padrão ERP Divino <site@divinoerp.com.br>).
O envio tem limite de 5 por IP e 60 no total por hora, e um campo escondido contra robôs. O site não grava os contatos: eles só chegam por e-mail. As variáveis VITE_ são públicas.

A página /demonstracao mostra todas as telas do sistema com dados fictícios.

Compra: os botões "Contratar o Básico/Profissional/Max" e a página /pro levam direto à página de pagamento do Asaas, por https://api.divinoerp.com.br/api/publico/contratar/{BASICO|PROFISSIONAL|MAX} (a API do ERP cria o link e, depois do pagamento, manda o e-mail para criar a conta). "Contratar agora", sem plano, abre /contratar com os planos. Demonstração e "Quero conhecer" continuam no formulário. O Customer tem uma aba na /contratar (ao lado de Mensal e Anual) e abre /montar-plano: o cliente marca as funções do sistema e os serviços exclusivos do Customer (frontend/src/lib/montarPlano.ts, a mesma lista das abas do painel), salva no navegador e, se quiser, envia a lista para a equipe pelo formulário. VITE_API_URL muda o endereço da API; VITE_CHECKOUT_PRO_URL, se preenchida, tem prioridade na /pro.

Para desenvolvimento entre em frontend, use Node 24, execute npm ci e npm run dev. Para validar use npm run lint e npm run build.
