const BASE_URL = "https://fg8o4oksg8swgksckg4scs0s.apps.cascavel.ifpr.edu.br/api";
const TRANSACOES_URL = BASE_URL + "/transacoes";
const CATEGORIAS_URL = BASE_URL + "/categorias";


async function listarTransacoes() {
  const response = await fetch(TRANSACOES_URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Erro ao listar transacoes.");
  }

  return response.json();
}

async function criarTransacao(transacao) {
  const response = await fetch(TRANSACOES_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(transacao),
  });

  if (!response.ok) {
    throw new Error("Erro ao criar transacao.");
  }

  return response.json();
}

async function buscarTransacaoPorId(id) {
  const response = await fetch(TRANSACOES_URL + "/" + id, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Erro ao buscar transacao.");
  }

  return response.json();
}

async function atualizarTransacao(id, transacao) {
  const response = await fetch(TRANSACOES_URL + "/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(transacao),
  });

  if (!response.ok) {
    throw new Error("Erro ao atualizar transacao.");
  }

  return response.json();
}

async function removerTransacao(id) {
  const response = await fetch(TRANSACOES_URL + "/" + id, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Erro ao remover transacao.");
  }
}

// Editar Transação 2.1

async function editarTransacao(id, transacao) {
  const response = await fetch(TRANSACOES_URL + "/" + id, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Erro ao editar transacao.");
  }

  return response.json();
}

// Transacoes - Listar com filtros (categoria, valorMin, valorMax)
async function filtrarTransacoes(categoria, valorMin, valorMax) {
  const params = new URLSearchParams();
  if (categoria) params.append("categoria", categoria);
  if (valorMin) params.append("valorMin", valorMin);
  if (valorMax) params.append("valorMax", valorMax);

  const response = await fetch(TRANSACOES_URL + "?" + params.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Erro ao filtrar transacoes.");
  }

  return response.json();
}

// ==================== CATEGORIAS ====================

// Categorias - Listar todas
async function listarCategorias() {
  const response = await fetch(CATEGORIAS_URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Erro ao listar categorias.");
  }

  return response.json();
}

// Categorias - Criar
async function criarCategoria(categoria) {
  const response = await fetch(CATEGORIAS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(categoria),
  });

  if (!response.ok) {
    throw new Error("Erro ao criar categoria.");
  }

  return response.json();
}

// Categorias - Buscar por ID
async function buscarCategoriaPorId(id) {
  const response = await fetch(CATEGORIAS_URL + "/" + id, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Erro ao buscar categoria.");
  }

  return response.json();
}

// Categorias - Atualizar
async function atualizarCategoria(id, categoria) {
  const response = await fetch(CATEGORIAS_URL + "/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(categoria),
  });

  if (!response.ok) {
    throw new Error("Erro ao atualizar categoria.");
  }

  return response.json();
}

// Categorias - Remover
async function removerCategoria(id) { 
  const response = await fetch(CATEGORIAS_URL + "/" + id, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Erro ao remover categoria.");
  }
}

window.listarTransacoes = listarTransacoes;
window.criarTransacao = criarTransacao;
window.buscarTransacaoPorId = buscarTransacaoPorId;
window.atualizarTransacao = atualizarTransacao;
window.removerTransacao = removerTransacao;
window.editarTransacao = editarTransacao;
window.filtrarTransacoes = filtrarTransacoes;
window.listarCategorias = listarCategorias;
window.criarCategoria = criarCategoria;
window.buscarCategoriaPorId = buscarCategoriaPorId;
window.atualizarCategoria = atualizarCategoria;
window.removerCategoria = removerCategoria;