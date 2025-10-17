function cadastrarUsuario(event) {
  event.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (!nome || !email || !senha) {
    alert("Preencha todos os campos.");
    return;
  }

  const usuario = { nome, email, senha };
  localStorage.setItem("usuario", JSON.stringify(usuario));
  alert("Cadastro realizado com sucesso!");
  window.location.href = "login.html";
}

function loginUsuario(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const senha = document.getElementById("loginSenha").value.trim();
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) {
    alert("Nenhum usuário cadastrado ainda.");
    return;
  }

  if (usuario.email === email && usuario.senha === senha) {
    localStorage.setItem("usuarioLogado", "true");
    alert("Login realizado com sucesso!");
    window.location.href = "produtos.html";
  } else {
    alert("Dados inválidos! Verifique seu e-mail e senha.");
  }
}

function verificarLogin() {
  if (!localStorage.getItem("usuarioLogado")) {
    alert("Você precisa estar logado para acessar esta página.");
    window.location.href = "login.html";
  }
}

let carrinho = [];

function adicionarAoCarrinho(produto, preco) {
  carrinho.push({ produto, preco });
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  alert(`${produto} adicionado ao carrinho.`);
}

function carregarCarrinho() {
  verificarLogin();
  const lista = document.getElementById("lista-carrinho");
  const totalSpan = document.getElementById("total");
  carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  let total = 0;
  lista.innerHTML = "";
  carrinho.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.produto} - R$ ${item.preco.toFixed(2)}`;
    lista.appendChild(li);
    total += item.preco;
  });
  totalSpan.textContent = total.toFixed(2);
}

function finalizarPedido() {
  const numero = "5519991998652";
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  let mensagem = `Cliente: ${usuario.nome} (${usuario.email})\n`;
  mensagem += "Pedido:\n";

  let total = 0;
  carrinho.forEach(item => {
    mensagem += `- ${item.produto} – R$ ${item.preco.toFixed(2)}\n`;
    total += item.preco;
  });

  mensagem += `Total: R$ ${total.toFixed(2)}`;
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
}