# Atividade B1A3: Frontend com Fetch API (CasalApp)

**Disciplina:** Programação Web II
**Tema:** Consumo de API REST com HTML + JavaScript (Fetch API)

---

## Objetivo

Construir páginas HTML que consumam a API REST do CasalApp implementando operações de CRUD e filtros utilizando a Fetch API. O aluno deve ler os **contratos de API** fornecidos e implementar o frontend a partir deles.


---

## Parte 1 — Categorias (CRUD completo)

### 1.1 Listar categorias (`categorias-listar.html`)

- Ao carregar a página, fazer `GET /categorias` e exibir todas as categorias em uma tabela ou lista
- Cada categoria deve mostrar: nome, descrição, cor (como fundo ou badge colorido) e ícone
- Incluir um botão "Excluir" em cada linha que chama `DELETE /categorias/{id}` e atualiza a lista

### 1.2 Criar categoria (`categoria-adicionar.html`)

- Formulário com campos: nome, descrição, cor (input type color), ícone
- Ao submeter, fazer `POST /categorias` com os dados do formulário
- Exibir a categoria criada (response) na página após o sucesso

### 1.3 Editar categoria

- Na página de listagem (`categorias-listar.html`), incluir um botão "Editar" em cada linha
- Ao clicar, preencher um formulário com os dados atuais da categoria (usar `GET /categorias/{id}`)
- Ao submeter a edição, fazer `PUT /categorias/{id}`
- Atualizar a lista após a edição

---

## Parte 2 — Transações (CRUD)

### 2.1 Editar transação

- Na página de listagem (`transacoes-listar.html`), incluir um botão "Editar" em cada linha
- Ao clicar, preencher um formulário com os dados atuais (usar `GET /transacoes/{id}`)
- Ao submeter, fazer `PUT /transacoes/{id}`
- Atualizar a lista após a edição

### 2.2 Cadastrar transação com seleção de categoria (`transacao-adicionar.html`)

- Ao carregar a página, fazer `GET /categorias` e popular um elemento `<select>` com as categorias retornadas
- Cada `<option>` deve exibir o **nome** da categoria, mas seu `value` deve ser o **id** da categoria
- Ao submeter o formulário, enviar no corpo da requisição (`POST /transacoes`) o **id** da categoria selecionada, nunca o nome
- Exibir mensagem de erro caso o carregamento das categorias falhe (ex: API indisponível)

O `<select>` deve ter a seguinte estrutura. Note que o `value` é o **id** e o texto visível é o **nome**:

```html
<select name="categoriaId" id="categoriaId">
  <option value="">Selecione uma categoria</option>
  <option value="1">Alimentação</option>
  <option value="2">Transporte</option>
  <option value="3">Lazer</option>
</select>
```

No HTML da sua página o `<select>` deve começar apenas com a opção vazia. As demais `<option>` devem ser criadas dinamicamente via JavaScript após o retorno do `GET /categorias`.

---

## Parte 3 — Exibição de categoria na listagem de transações

### 3.1 Contexto do problema

A API pode retornar o campo `categoria` de uma transação de duas formas distintas:

- **String genérica:** a categoria foi salva como texto livre, por exemplo `"Alimentação"`. Neste caso, exiba o valor diretamente.
- **Número (ID):** a categoria foi salva como referência a um registro do banco, por exemplo `3`. Neste caso, o número corresponde ao `id` de uma categoria e **deve ser convertido para o nome** antes de exibir.

Essa inconsistência pode ocorrer porque transações antigas foram cadastradas antes de o sistema adotar categorias estruturadas, ou porque diferentes versões da API gravaram o campo de formas diferentes.


---

## Requisitos técnicos

- Usar **Fetch API**
- Usar `Content-Type: application/json` nas requisições POST e PUT
- Tratar o status da resposta: exibir mensagem ao usuário quando a API retornar erro (ex: 404)
