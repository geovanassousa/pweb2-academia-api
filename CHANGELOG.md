# Changelog

## Parcial 1 – Estrutura inicial da API

### Implementado

- Criação do repositório GitHub do projeto.
- Inicialização do projeto Node.js com npm.
- Instalação do Express para construção da API REST.
- Instalação do Nodemon para desenvolvimento.
- Organização inicial da estrutura do backend.
- Configuração inicial da aplicação Express.
- Implementação de middleware para interpretação de JSON.
- Implementação de logging básico das requisições HTTP.
- Criação de rota inicial para verificação da API.
- Configuração do servidor na porta 3000.
- Teste local da API com resposta HTTP bem-sucedida.

### Tecnologias

- Node.js
- Express
- Nodemon

## Desenvolvimento da API

### Banco de dados e persistência

- Configuração do PostgreSQL.
- Integração com o Prisma ORM.
- Definição dos modelos User, Workout e CheckIn.
- Criação e organização das migrações do banco de dados.

### Autenticação e autorização

- Implementação de autenticação utilizando JWT.
- Implementação de hash de senhas com bcryptjs.
- Criação dos papéis MEMBER, TRAINER e ADMIN.
- Implementação de middleware de autenticação.
- Implementação de controle de acesso baseado em papéis.

### Funcionalidades

- Implementação do cadastro e listagem de usuários.
- Implementação do login.
- Implementação do cadastro e listagem de treinos.
- Implementação do registro de check-ins.
- Implementação da consulta dos próprios check-ins.
- Implementação da consulta administrativa de todos os check-ins.

### Validação e tratamento de erros

- Implementação de schemas de validação utilizando Zod.
- Sanitização de nome e e-mail no cadastro de usuários.
- Implementação de middleware centralizado de tratamento de erros.
- Implementação de middleware para rotas inexistentes.
- Padronização das respostas de erro.

### Cache e infraestrutura

- Integração com Redis para cache da listagem de treinos.
- Configuração de TTL de 60 segundos.
- Implementação de invalidação do cache após cadastro de treinos.
- Criação do Dockerfile e configuração do Docker Compose.
- Configuração de duas instâncias da API.
- Configuração do Nginx como proxy reverso e balanceador de carga.

### Segurança e testes

- Seleção e documentação de requisitos do OWASP ASVS 5.0.0.
- Testes de autenticação e autorização.
- Testes de validação de entradas.
- Testes de respostas para rotas inexistentes.
- Verificação do funcionamento do cache Redis.
- Verificação do balanceamento entre as instâncias da API.

## Tecnologias utilizadas

- Node.js
- Express
- PostgreSQL
- Prisma ORM
- JWT
- bcryptjs
- Zod
- Redis
- Docker
- Docker Compose
- Nginx
