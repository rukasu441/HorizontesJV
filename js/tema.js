function aplicarTema(escolha) {
  let tema = escolha;
  if (escolha === "auto") {
    tema = window.matchMedia("(prefers-color-scheme: light)").matches ? "claro" : "escuro";
  }
  document.documentElement.dataset.tema = tema;
}

aplicarTema(localStorage.getItem("tema") || "claro");
