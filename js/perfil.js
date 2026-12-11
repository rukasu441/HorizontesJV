const form = document.getElementById("form-perfil");
const campoNome = document.getElementById("pf-nome");
const campoEmail = document.getElementById("pf-email");
const msgPerfil = document.getElementById("msg-perfil");
const msgRestaurar = document.getElementById("msg-restaurar");

function mostrarMensagem(elemento, texto) {
  elemento.textContent = texto;
  setTimeout(() => (elemento.textContent = ""), 3000);
}

function marcarTema(tema) {
  document.querySelector(`input[name="tema"][value="${tema}"]`).checked = true;
}

// ao abrir a página: preenche nome/e-mail e marca o tema salvo
const perfil = JSON.parse(localStorage.getItem("perfil")) || {};
campoNome.value = perfil.nome || "";
campoEmail.value = perfil.email || "";
marcarTema(localStorage.getItem("tema") || "claro");

// salva o nome e e-mail (o próprio navegador valida o email)
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const dados = { nome: campoNome.value.trim(), email: campoEmail.value.trim() };
  localStorage.setItem("perfil", JSON.stringify(dados));
  mostrarMensagem(msgPerfil, "Alterações salvas!");
});

// trocar de tema
document.querySelectorAll('input[name="tema"]').forEach((opcao) => {
  opcao.addEventListener("change", () => {
    aplicarTema(opcao.value);
    localStorage.setItem("tema", opcao.value);
  });
});

// restaurar padrão
document.getElementById("btn-restaurar").addEventListener("click", () => {
  localStorage.removeItem("perfil");
  localStorage.removeItem("tema");
  form.reset();
  aplicarTema("auto");
  marcarTema("auto");
  mostrarMensagem(msgRestaurar, "Configurações restauradas.");
});
