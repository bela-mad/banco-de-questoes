# SimulaComp — Back-end

Repositório Back-End do SimulaComp, plataforma para montar e baixar listas de exercícios de Computação. Desenvolvida para o Trabalho de Conclusão de Curso de Isabela Madureira Argolo na Universidade Estadual de Santa Cruz (UESC), no contexto da iniciativa de banco de questões da GERAC/PROGRAD.

## Funcionalidades

- Consulta ao acervo e seleção de questões por filtros.
- Geração de listas em PDF e DOCX.
- Recebimento de questões submetidas por colaboradores.
- Autenticação administrativa, revisão de submissões, gestão do acervo e relatórios.

## Tecnologias

Node.js, Express, MariaDB, Sequelize, PDFKit, docx, Sharp e Nodemailer.

## Executar localmente

Utilize Node.js 24, npm e uma instalação MariaDB.

```bash
git clone https://github.com/bela-mad/banco-de-questoes.git
cd banco-de-questoes
npm ci --include=dev
```

Crie um banco MariaDB e um usuário com acesso a ele. Copie `.env.example` para `.env` e preencha `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` e `DB_PASSWORD`. O exemplo usa a porta 3307; ajuste conforme sua instalação.

No mesmo arquivo, configure os endereços locais:

```dotenv
NODE_ENV=development
BACK_PORT=3000
TRUST_PROXY=0
CORS_ORIGINS=http://localhost:5173
PUBLIC_API_URL=http://localhost:3000
FRONTEND_URL=http://localhost:5173
```

Gere um segredo e acrescente o resultado ao `.env` como `SESSION_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Em um banco novo, execute os comandos abaixo em sequência, avançando apenas se a etapa anterior concluir sem erro:

```bash
npx sequelize-cli db:migrate --env development
npx sequelize-cli db:seed:all --env development
node scripts/adicionarQuestoes.js
npm start
```

As migrações criam as tabelas, os seeders carregam as classificações e o importador lê `scripts/data/questoes_simulacomp.xlsx`. A carga inicial é destinada a um banco vazio.

A API ficará disponível em `http://localhost:3000`. Para utilizar a plataforma, configure e inicie também o [front-end](https://github.com/bela-mad/banco-de-questoes-front).

## Acesso administrativo

Para criar uma conta, defina temporariamente `ADMIN_NOME`, `ADMIN_EMAIL` e `ADMIN_SENHA` no `.env`. Use uma senha com pelo menos 12 caracteres e execute:

```bash
npm run admin:criar
```

Depois, remova essas três variáveis do arquivo. O login é realizado na rota `/admin/login` do front-end.

O envio de notificações de revisão depende da configuração das variáveis `SMTP_*` indicadas em `.env.example`. Não inclua credenciais no versionamento.
