# Quiz Fitness Interativo

Aplicação completa e simples para iniciantes, com front-end em HTML/CSS/JavaScript puro, back-end Node.js/Express e MySQL.

## Etapa 1 — Planejamento

- **Arquitetura:** o Express serve os arquivos de `frontend/` e disponibiliza a API REST em `/api`. O MySQL armazena leads na tabela `leads_quiz`.
- **Fluxo:** quiz dinâmico → conteúdos intermediários → formulário LGPD → POST `/api/leads` → animação → resultado personalizado → checkout.
- **Banco:** `database/schema.sql` cria o banco `quiz_fitness` e a tabela com colunas individuais, UTMs e JSON das respostas.
- **Diagnóstico:** `backend/services/diagnosticoService.js` possui pesos comentados e três perfis editáveis.
- **Arquivos:** `frontend/js/renderers.js` monta cada etapa conforme o `type`; `frontend/js/app.js` controla estado, progresso, localStorage e envio.

## Etapa 2 — Banco e back-end

Arquivos principais: `package.json`, `backend/server.js`, `backend/config/database.js`, controllers, rotas, middlewares, validadores e `database/schema.sql`.

## Etapa 3 — Front-end do quiz

Abra `/`. O quiz usa um único container em `frontend/index.html` e renderizadores para `card_escolha_unica`, `btn_escolha_unica`, `conteudo`, `form_lead`, `loading` e `resultado`.

## Etapa 4 — Painel administrativo

Abra `/admin`. Recursos: login JWT, cards de estatísticas, filtros, pesquisa, paginação, botão para marcar lead como contatado, abertura do WhatsApp, remoção de leads e exportação CSV.

## Etapa 5 — Testes e publicação

### Comandos locais

```bash
npm install
cp .env.example .env
mysql -u root -p < database/schema.sql
# se a tabela já existia antes do botão de contato, rode também o ALTER comentado no final do schema.sql
npm run admin:hash -- MinhaSenhaForte
# cole o hash em ADMIN_PASSWORD_HASH no .env
npm run dev
```

Acesse `http://localhost:3000` e `http://localhost:3000/admin`.

### Testar API

```bash
curl http://localhost:3000/health
curl -X POST http://localhost:3000/api/admin/login -H "Content-Type: application/json" -d '{"usuario":"admin","senha":"MinhaSenhaForte"}'
```

### Publicação na Hostinger com Node.js

1. Verifique no painel se seu plano suporta Node.js/Aplicações Node.
2. Crie um banco MySQL no painel e anote host, nome, usuário e senha.
3. Importe `database/schema.sql` pelo phpMyAdmin ou terminal.
4. Envie todos os arquivos do projeto para a hospedagem.
5. Configure variáveis de ambiente equivalentes ao `.env` no painel Node.js.
6. Defina o comando de inicialização como `npm start` e a pasta do app como a raiz do projeto.
7. Aponte domínio ou subdomínio para a aplicação Node no painel.
8. Ajuste `APP_URL`, `CORS_ORIGIN` e o link de checkout em `frontend/js/data.js`.
9. Reinicie a aplicação e teste `/health`, `/` e `/admin`.

### Se o plano aceitar somente HTML/CSS/JS/PHP

Use este projeto Node.js como versão principal em uma VPS/Cloud ou migre a API para PHP separadamente: mantenha `frontend/`, crie endpoints PHP equivalentes para login, leads e CSV, e reutilize o mesmo MySQL. Não misture PHP neste código principal para evitar confusão.

## Checklist de funcionamento

- [ ] Quiz avança uma etapa por vez.
- [ ] Voltar mantém respostas.
- [ ] localStorage recupera progresso.
- [ ] Lead salva no MySQL.
- [ ] Resultado muda conforme respostas.
- [ ] Admin lista, filtra, marca contato, remove leads e exporta CSV.

## Checklist de segurança

- [ ] `.env` fora do Git.
- [ ] Senha admin gerada com hash bcrypt.
- [ ] `JWT_SECRET` longo e único.
- [ ] MySQL com usuário de permissões limitadas.
- [ ] HTTPS ativo no domínio.
- [ ] Política de privacidade compatível com IP/user-agent.

## Checklist de publicação

- [ ] Node.js habilitado na Hostinger.
- [ ] Banco criado e schema importado.
- [ ] Variáveis configuradas.
- [ ] Checkout real configurado.
- [ ] Domínio/subdomínio apontado.

## Informações para alterar

- Dados do banco no `.env`.
- `ADMIN_USER` e `ADMIN_PASSWORD_HASH`.
- `JWT_SECRET`.
- Checkout em `frontend/js/data.js`.
- WhatsApp secundário em `frontend/js/renderers.js`.
- Domínio em `APP_URL` e `CORS_ORIGIN`.
