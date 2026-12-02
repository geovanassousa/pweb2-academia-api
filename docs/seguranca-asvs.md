# Verificação de Segurança – OWASP ASVS 5.0.0

O projeto Academia API utiliza o OWASP Application Security Verification Standard (ASVS), versão 5.0.0, como referência para selecionar e documentar requisitos de segurança aplicáveis à API.

Os requisitos selecionados consideram autenticação, autorização, validação de entradas, proteção de credenciais e tratamento de erros.

## Requisitos selecionados

### 1. v5.0.0-6.2 – Segurança de senhas

**Referência:** ASVS V6 – Authentication.

**Implementação:** As senhas dos usuários são armazenadas utilizando bcrypt, evitando o armazenamento de senhas em texto puro.

**Evidência:** Implementação de hash de senha no serviço de autenticação/usuários.

**Situação:** Implementado. Os parâmetros do bcrypt ainda precisam ser verificados.

### 2. v5.0.0-8.2.1 – Restrição de acesso a funções

**Referência:** ASVS V8 – Authorization.

**Implementação:** A API utiliza controle de acesso baseado em papéis (MEMBER, TRAINER e ADMIN), restringindo o acesso a funcionalidades conforme as permissões definidas.

**Evidência:** Middleware de autorização por papéis e proteção das rotas.

**Situação:** Implementado e testado.

### 3. v5.0.0-2.2.1 – Validação de entradas

**Referência:** ASVS V2 – Validation and Sanitization.

**Implementação:** Os dados recebidos nas requisições são validados utilizando Zod, de acordo com os schemas definidos.

**Evidência:** Schemas de validação utilizados nos endpoints de usuários, autenticação e treinos.

**Situação:** Implementado.

### 4. v5.0.0-1.2.4 – Proteção contra injeção em consultas

**Referência:** ASVS V1 – Encoding and Sanitization.

**Implementação:** O acesso ao banco de dados é realizado utilizando Prisma ORM, que permite o uso de consultas parametrizadas e reduz os riscos de SQL Injection.

**Evidência:** Utilização do Prisma ORM nas operações com PostgreSQL.

**Situação:** Implementado por meio da utilização do ORM.

### 5. v5.0.0-16.5.1 – Tratamento seguro de erros

**Referência:** ASVS V16 – Security Logging and Error Handling.

**Implementação:** A API retorna mensagens genéricas para erros internos e utiliza middleware centralizado de tratamento de erros e de rotas inexistentes.

**Evidência:** `errorMiddleware.js` e `notFoundMiddleware.js`.

**Situação:** Implementado. O tratamento centralizado foi configurado.

## Justificativa

Os requisitos selecionados foram considerados relevantes para o contexto da Academia API, que possui autenticação, diferentes níveis de acesso, processamento de dados enviados pelos usuários e operações persistentes no banco de dados.

A aplicação desses controles contribui para reduzir riscos relacionados ao acesso não autorizado, armazenamento inadequado de credenciais, entradas inválidas, injeção de consultas e exposição de informações internas.

A seleção utiliza o OWASP ASVS 5.0.0 como referência de verificação. A implementação dos controles não representa certificação ou conformidade integral com o padrão.

## Evidências de testes práticos

### Teste 1 – Restrição de acesso por papel

**Endpoint:** GET /users

**Usuário utilizado:** TRAINER

**Resultado:** A API retornou mensagem de acesso negado ao tentar acessar a listagem de usuários.

**Conclusão:** O controle de autorização por papéis restringiu o acesso conforme esperado.

### Teste 2 – Acesso sem autenticação

**Endpoint:** GET /users

**Resultado:** A API retornou a mensagem "Token de autenticação não informado."

**Conclusão:** A rota protegida rejeitou a requisição sem token JWT.

### Teste 3 – Validação de entradas

**Endpoint:** POST /workouts

**Entrada enviada:** Objeto JSON vazio.

**Resultado:** A API retornou "Dados inválidos", indicando o campo obrigatório title.

**Conclusão:** O mecanismo de validação rejeitou dados incompletos enviados ao endpoint.

### Teste 4 – Rota inexistente

**Endpoint:** GET /rota-inexistente

**Resultado:** A API retornou HTTP 404 e a mensagem "Rota não encontrada."

**Conclusão:** O middleware de rota inexistente está funcionando.

### Teste 5 – Cache Redis

**Endpoint:** GET /workouts

**Resultado:** Os logs das instâncias registraram consulta ao banco de dados e recuperação por CACHE.

**Conclusão:** O Redis está funcionando como mecanismo de cache para a listagem de treinos.