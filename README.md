# Exemplo didatico de MongoDB

Este projeto cria um ambiente simples para estudar CRUD no MongoDB com tres colecoes:

- `poducts`
- `user`
- `orders`

Os nomes acima seguem exatamente o pedido original, inclusive `poducts` e `user`.

## Estrutura

```text
.
|-- docker-compose.yml
|-- README.md
`-- scripts
    |-- 01-seed.js
    |-- 02-crud-poducts.js
    |-- 03-crud-user.js
    `-- 04-crud-orders.js
```

## Pre-requisitos

Voce pode seguir por um destes caminhos:

### Opcao 1: usando Docker

- Docker Desktop
- Docker Compose

### Opcao 2: usando MongoDB local

- MongoDB rodando em `mongodb://localhost:27017`
- `mongosh` instalado

## Subindo o MongoDB com Docker

No diretorio do projeto, execute:

```bash
docker compose up -d
```

Isso iniciara um container MongoDB em `localhost:27017` e montara a pasta `scripts` dentro do container em `/scripts`.

Se voce estiver usando Git Bash no Windows, caminhos absolutos como `/scripts/...` podem ser convertidos automaticamente para um caminho do Windows antes de entrar no container. Por isso, os exemplos com Docker abaixo usam `//scripts/...`, que evita essa conversao.

## Criando os dados iniciais

### Com `mongosh` instalado na maquina

```bash
mongosh "mongodb://localhost:27017" scripts/01-seed.js
```

### Usando o `mongosh` dentro do container Docker

```bash
docker compose exec mongo mongosh "mongodb://localhost:27017" //scripts/01-seed.js
```

Alternativa equivalente no Git Bash:

```bash
MSYS_NO_PATHCONV=1 docker compose exec mongo mongosh "mongodb://localhost:27017" /scripts/01-seed.js
```

## CRUD da colecao `poducts`

Executa um ciclo completo de create, read, update e delete:

```bash
mongosh "mongodb://localhost:27017" scripts/02-crud-poducts.js
```

ou

```bash
docker compose exec mongo mongosh "mongodb://localhost:27017" //scripts/02-crud-poducts.js
```

Operacoes demonstradas:

- cria um produto `HEAD-900`
- consulta o produto recem-criado
- atualiza preco e estoque
- remove o produto criado no exemplo

## CRUD da colecao `user`

```bash
mongosh "mongodb://localhost:27017" scripts/03-crud-user.js
```

ou

```bash
docker compose exec mongo mongosh "mongodb://localhost:27017" //scripts/03-crud-user.js
```

Operacoes demonstradas:

- cria a usuaria `Carla Oliveira`
- consulta por email
- atualiza cidade e pontuacao
- remove a usuaria criada no exemplo

## CRUD da colecao `orders`

Este script depende do seed, porque usa um usuario e um produto base ja cadastrados.

```bash
mongosh "mongodb://localhost:27017" scripts/04-crud-orders.js
```

ou

```bash
docker compose exec mongo mongosh "mongodb://localhost:27017" //scripts/04-crud-orders.js
```

Operacoes demonstradas:

- cria o pedido `ORD-2001`
- consulta o pedido criado
- altera o status para `paid`
- remove o pedido criado no exemplo

## Consultas uteis no mongosh

Se quiser explorar manualmente depois do seed:

```javascript
use("didactic_store")

db.getCollection("poducts").find()
db.getCollection("user").find()
db.getCollection("orders").find()
```

## Limpando o ambiente

Se estiver usando Docker:

```bash
docker compose down -v
```

Isso remove o container e o volume com os dados do exemplo.