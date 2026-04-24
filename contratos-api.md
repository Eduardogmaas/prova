# Atividade Prática: Arquitetura e Contratos de API (CasalApp)

**Disciplina:** Programação Web II  
**Tema:** Protocolo HTTP e Estilo Arquitetural REST  

---

## Contexto do Sistema: CasalApp

O **CasalApp** é uma plataforma projetada para que casais organizem sua vida financeira. O sistema é baseado em **Casas**: um usuário cria ou entra em uma casa, e todas as despesas e categorias pertencem àquela unidade familiar.

---

## Instruções

- Para cada funcionalidade abaixo, você deve definir o **contrato técnico**

---

##  O Modelo de Contrato

Para cada exercício, preencha a estrutura abaixo :

| Atributo | Definição Técnica |
|----------|------------------|
| **Endpoint** | Verbo HTTP + Caminho (ex: `POST /v1/usuarios` para criar ou `GET /v1/usuario/{id}` para recurso) |
| **Request Body** | Objeto JSON enviado pelo cliente |
| **Response Body** | Objeto JSON retornado pelo servidor |
| **Status Codes** | Sucesso (2xx) e principais Erros (4xx ou 5xx) |---

## Exercícios de Design


### Criar casa
**Endpoint**`POST /casas`
**Request Body**
```json
{
  "nome": "Casa da Ana e Bruno",
  "descricao": "Controle financeiro do casal",
  "moeda": "BRL"
}
```
**Response Body**
```json
{
  "id": 1,
  "nome": "Casa da Ana e Bruno",
  "descricao": "Controle financeiro do casal",
  "moeda": "BRL",
  "criadaEm": "2026-03-13T10:30:00Z"
}
```
**Status Codes**

- `201 Created` → casa criada com sucesso
- `400 Bad Request` → dados inválidos no body
- `401 Unauthorized` → usuário não autenticado
- `500 Internal Server Error` → erro interno do servidor


---
### Obter uma casa
**Endpoint**`GET /casa/{id}` (singular)

**Response Body**

**Status Codes**

### Deletar casa: 
**Endpoint** `DELETE /casa/{id}` (singular)

**Response Body**

**Status Codes**


---
### Criar conta de usuario
**Endpoint** `POST /usuarios` (plural para criar)

**Request Body**

**Response Body**

**Status Codes**

---
### Recuperar um usuário
**Endpoint:**  e `GET /usuario/{id}` (singular para obter um específico)

**Request Body**

**Response Body**

**Status Codes**


---
### Autenticação
**Endpoint:** `POST /auth/login` (para autenticar e obter token)

**Request Body**

**Response Body**

**Status Codes**

- **Desafio:** Se a senha estiver incorreta, qual código da família 4xx melhor representa "Não Autorizado"?


---
### Criar categoria: 
**Endpoint:** `POST /casa/{casaId}/categorias` (plural porque é uma coleção)

**Request Body**

**Response Body**

**Status Codes**

---
### Listar categorias: 
**Endpoint:** `GET /casa/{casaId}/categorias` (plural porque é lista)

**Request Body**

**Response Body**

**Status Codes**

---
### Obter uma categoria: 

**Endpoint:** `GET /casa/{casaId}/categoria/{id}` (singular)

**Request Body**

**Response Body**

**Status Codes**



---
### Criar transação: 

**Endpoint:** `POST /casa/{casaId}/transacoes` (plural porque é coleção)

**Request Body**

**Response Body**

**Status Codes**

---
### Obter transação: 

**Endpoint:** `GET /casa/{casaId}/transacao/{id}` (singular)

**Request Body**

**Response Body**

**Status Codes**

---
### Listar transações:

**Endpoint:** `GET /casa/{casaId}/transacoes` (plural para lista)

**Request Body**

**Response Body**

**Status Codes**


---

## Contratos Implementados (casalappdemo API — `http://localhost:8080`)

Os contratos abaixo estão implementados na API `casalappdemo` e podem ser consumidos pelo frontend.

---

### Categorias

#### Criar categoria
**Endpoint:** `POST /categorias`

**Request Body**
```json
{
  "nome": "Alimentação",
  "descricao": "Gastos com comida e restaurantes",
  "cor": "#FF5733",
  "icone": "🍔"
}
```

**Response Body**
```json
{
  "id": 1,
  "nome": "Alimentação",
  "descricao": "Gastos com comida e restaurantes",
  "cor": "#FF5733",
  "icone": "🍔"
}
```

**Status Codes**

- `201 Created` → categoria criada com sucesso

---

#### Listar categorias
**Endpoint:** `GET /categorias`

**Response Body**
```json
[
  {
    "id": 1,
    "nome": "Alimentação",
    "descricao": "Gastos com comida e restaurantes",
    "cor": "#FF5733",
    "icone": "🍔"
  },
  {
    "id": 2,
    "nome": "Transporte",
    "descricao": "Uber, ônibus, combustível",
    "cor": "#3498DB",
    "icone": "🚗"
  }
]
```

**Status Codes**

- `200 OK` → lista retornada (pode ser vazia)

---

#### Buscar categoria por ID
**Endpoint:** `GET /categorias/{id}`

**Response Body**
```json
{
  "id": 1,
  "nome": "Alimentação",
  "descricao": "Gastos com comida e restaurantes",
  "cor": "#FF5733",
  "icone": "🍔"
}
```

**Status Codes**

- `200 OK` → categoria encontrada
- `404 Not Found` → categoria não existe

---

#### Atualizar categoria
**Endpoint:** `PUT /categorias/{id}`

**Request Body**
```json
{
  "nome": "Alimentação e Bebidas",
  "descricao": "Gastos com comida, restaurantes e bebidas",
  "cor": "#E74C3C",
  "icone": "🍕"
}
```

**Response Body**
```json
{
  "id": 1,
  "nome": "Alimentação e Bebidas",
  "descricao": "Gastos com comida, restaurantes e bebidas",
  "cor": "#E74C3C",
  "icone": "🍕"
}
```

**Status Codes**

- `200 OK` → categoria atualizada
- `404 Not Found` → categoria não existe

---

#### Deletar categoria
**Endpoint:** `DELETE /categorias/{id}`

**Response Body:** vazio

**Status Codes**

- `204 No Content` → categoria removida
- `404 Not Found` → categoria não existe

---

### Transações

#### Criar transação
**Endpoint:** `POST /transacoes`

**Request Body**
```json
{
  "descricao": "Supermercado Extra",
  "categoria": "Alimentação",
  "valor": 150.75,
  "dataTransacao": "2026-04-15T10:30:00.000+00:00"
}
```

**Response Body**
```json
{
  "id": 1,
  "descricao": "Supermercado Extra",
  "categoria": "Alimentação",
  "valor": 150.75,
  "dataTransacao": "2026-04-15T10:30:00.000+00:00"
}
```

**Status Codes**

- `201 Created` → transação criada com sucesso

---

#### Listar transações (com filtros opcionais)
**Endpoint:** `GET /transacoes`

**Query Parameters (opcionais):**

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `categoria` | String | Filtra por categoria (case-insensitive) |
| `valorMin` | Double | Valor mínimo (inclusive) |
| `valorMax` | Double | Valor máximo (inclusive) |

**Exemplos:**
- `GET /transacoes` → todas as transações
- `GET /transacoes?categoria=Alimentação` → somente alimentação
- `GET /transacoes?valorMin=100&valorMax=500` → entre R$100 e R$500
- `GET /transacoes?categoria=Transporte&valorMin=50` → combinar filtros

**Response Body**
```json
[
  {
    "id": 1,
    "descricao": "Supermercado Extra",
    "categoria": "Alimentação",
    "valor": 150.75,
    "dataTransacao": "2026-04-15T10:30:00.000+00:00"
  }
]
```

**Status Codes**

- `200 OK` → lista retornada (pode ser vazia)

---

#### Buscar transação por ID
**Endpoint:** `GET /transacoes/{id}`

**Response Body**
```json
{
  "id": 1,
  "descricao": "Supermercado Extra",
  "categoria": "Alimentação",
  "valor": 150.75,
  "dataTransacao": "2026-04-15T10:30:00.000+00:00"
}
```

**Status Codes**

- `200 OK` → transação encontrada
- `404 Not Found` → transação não existe

---

#### Atualizar transação
**Endpoint:** `PUT /transacoes/{id}`

**Request Body**
```json
{
  "descricao": "Supermercado Extra (corrigido)",
  "categoria": "Alimentação",
  "valor": 175.00,
  "dataTransacao": "2026-04-15T10:30:00.000+00:00"
}
```

**Response Body**
```json
{
  "id": 1,
  "descricao": "Supermercado Extra (corrigido)",
  "categoria": "Alimentação",
  "valor": 175.00,
  "dataTransacao": "2026-04-15T10:30:00.000+00:00"
}
```

**Status Codes**

- `200 OK` → transação atualizada
- `404 Not Found` → transação não existe

---

#### Deletar transação
**Endpoint:** `DELETE /transacoes/{id}`

**Response Body:** vazio

**Status Codes**

- `204 No Content` → transação removida
- `404 Not Found` → transação não existe

