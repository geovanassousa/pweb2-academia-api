# Academia API – PWeb2

API RESTful para gerenciamento de uma academia, desenvolvida como trabalho final da disciplina Programação para Web 2.

O sistema permite o cadastro e a autenticação de usuários, o gerenciamento de treinos e o registro de check-ins, utilizando autenticação JWT e controle de acesso por papéis.

## 1. Tecnologias utilizadas

- Node.js
- Express 5
- PostgreSQL 16
- Prisma ORM 6
- JWT (JSON Web Token)
- bcryptjs
- Zod
- Redis 7
- Docker e Docker Compose
- Nginx

## 2. Arquitetura do projeto

A aplicação utiliza uma arquitetura organizada em camadas:

- **config:** configuração das conexões com PostgreSQL e Redis.
- **controllers:** tratamento das requisições HTTP.
- **middlewares:** autenticação, autorização e tratamento de erros.
- **routes:** definição dos endpoints.
- **schemas:** validação dos dados com Zod.
- **services:** regras de negócio e operações da aplicação.

A infraestrutura utiliza Docker Compose para executar o PostgreSQL, Redis e duas instâncias da API. O Nginx atua como proxy reverso e distribui as requisições entre as instâncias.

## 3. Perfis de acesso

A API utiliza três papéis:

| Perfil | Permissões |
|---|---|
| MEMBER | Consultar treinos, registrar check-ins e consultar seus próprios check-ins. |
| TRAINER | Consultar treinos, cadastrar treinos e utilizar as funcionalidades de membro. |
| ADMIN | Consultar usuários e todos os check-ins, além das demais funcionalidades administrativas. |

O cadastro público cria usuários com o perfil MEMBER.

## 4. Endpoints disponíveis

A URL-base da API executada pelo Docker Compose é:

`http://localhost:8080`

### Autenticação

| Método | Endpoint | Descrição | Acesso |
|---|---|---|---|
| POST | /auth/login | Realizar login e obter token JWT | Público |

### Usuários

| Método | Endpoint | Descrição | Acesso |
|---|---|---|---|
| POST | /users | Cadastrar usuário | Público |
| GET | /users | Listar usuários | ADMIN |

### Treinos

| Método | Endpoint | Descrição | Acesso |
|---|---|---|---|
| GET | /workouts | Listar treinos | Autenticado |
| POST | /workouts | Cadastrar treino | TRAINER ou ADMIN |

### Check-ins

| Método | Endpoint | Descrição | Acesso |
|---|---|---|---|
| POST | /checkins | Registrar check-in | Autenticado |
| GET | /checkins/me | Listar os próprios check-ins | Autenticado |
| GET | /checkins | Listar todos os check-ins | ADMIN |

## 5. Exemplos de requisições

### Cadastro de usuário

`POST /users`

```json
{
  "name": "Maria Silva",
  "email": "maria@email.com",
  "password": "senha123"
}
```

### Login

`POST /auth/login`

```json
{
  "email": "maria@email.com",
  "password": "senha123"
}
```

Após o login, a API fornece um token JWT para acessar as rotas protegidas.

### Cadastro de treino

`POST /workouts`

```json
{
  "title": "Treino de membros superiores",
  "description": "Exercícios para membros superiores"
}
```

O usuário autenticado precisa possuir perfil TRAINER ou ADMIN.

### Registro de check-in

`POST /checkins`

Requer autenticação JWT. O usuário é identificado pelo token utilizado na requisição.

## 6. Autenticação e segurança

As rotas protegidas exigem o envio do token JWT no cabeçalho HTTP:

`Authorization: Bearer SEU_TOKEN`

Os principais mecanismos de segurança implementados são:

- Autenticação por JWT.
- Controle de acesso baseado em papéis (RBAC).
- Armazenamento de senhas com hash bcrypt.
- Validação de entradas utilizando Zod.
- Sanitização de nome e e-mail no cadastro.
- Tratamento centralizado de erros.
- Respostas padronizadas para erros e rotas inexistentes.
- Utilização do Prisma ORM nas operações com o banco de dados.

A documentação dos requisitos selecionados do OWASP ASVS 5.0.0 está disponível em `docs/seguranca-asvs.md`.

## 7. Banco de dados

O projeto utiliza PostgreSQL com Prisma ORM.

O banco possui os seguintes modelos:

- **User:** armazena os dados dos usuários e seus papéis.
- **Workout:** armazena os treinos cadastrados e o treinador responsável.
- **CheckIn:** registra os check-ins dos usuários.

O schema está definido em `prisma/schema.prisma`, e as migrações estão organizadas no diretório `prisma/migrations`.

## 8. Cache

O Redis é utilizado como mecanismo de cache para a listagem de treinos.

A implementação possui:

- Tempo de expiração (TTL) de 60 segundos.
- Recuperação de dados do cache quando disponíveis.
- Consulta ao PostgreSQL quando não há dados em cache.
- Invalidação do cache após o cadastro de um novo treino.

## 9. Balanceamento de carga

A aplicação possui duas instâncias da API:

- academia_api1
- academia_api2

O Nginx funciona como proxy reverso, distribuindo as requisições entre as duas instâncias por meio de um upstream.

A aplicação utiliza Docker Compose para executar e integrar os serviços.

## 10. Como executar o projeto

### Pré-requisitos

- Docker instalado.
- Docker Compose disponível.
- Git instalado.

### Clonar o repositório

```bash
git clone https://github.com/geovanassousa/pweb2-academia-api.git
cd pweb2-academia-api
```

### Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando como referência:

```env
DATABASE_URL="postgresql://postgres:academia123@localhost:5432/academia_db?schema=public"
JWT_SECRET="substitua_por_uma_chave_secreta_forte"
JWT_EXPIRES_IN="1d"
REDIS_URL="redis://localhost:6379"
```

Utilize uma chave JWT própria e mantenha o arquivo `.env` fora do controle de versão.

### Iniciar os serviços

```bash
docker compose up --build -d
```

### Aplicar as migrações do banco de dados

```bash
docker compose exec api1 npx prisma migrate deploy
```

### Acessar a API

Após a inicialização, a API estará disponível em:

`http://localhost:8080`

A rota inicial pode ser acessada em:

`GET http://localhost:8080/`

Resposta esperada:

```json
{
  "message": "API da Academia está funcionando!"
}
```

### Consultar os logs

```bash
docker compose logs -f
```

### Parar os serviços

```bash
docker compose down
```

Para remover também os dados persistidos no volume do PostgreSQL:

```bash
docker compose down -v
```

**Atenção:** o último comando apaga os dados armazenados no volume do banco.

## 11. Estrutura de diretórios

```text
pweb2-academia-api/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   ├── schemas/
│   ├── services/
│   ├── app.js
│   └── server.js
├── docs/
│   └── seguranca-asvs.md
├── nginx/
│   └── nginx.conf
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

## 12. Considerações finais

A Academia API foi desenvolvida com o objetivo de aplicar conceitos de desenvolvimento de APIs RESTful, autenticação, autorização, persistência de dados, validação, segurança, cache e infraestrutura distribuída.

O projeto reúne esses recursos em uma aplicação organizada em camadas e executada por meio de contêineres Docker.

---

**Disciplina:** Programação para Web 2 (PWeb2)  
**Projeto:** Academia API
