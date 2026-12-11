function aplicarTema(escolha) {
  let tema = escolha;
  if (escolha === "auto") {
    tema = window.matchMedia("(prefers-color-scheme: claro)").matches ? "escuro" : "claro";
  }
  document.documentElement.dataset.tema = tema;
}

aplicarTema(localStorage.getItem("tema") || "claro");
