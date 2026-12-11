const campoBusca = document.getElementById("busca-destino");
const cardsDestino = document.querySelectorAll(".destinos-card");
const mensagemSemResultados = document.getElementById("sem-resultados");

campoBusca.addEventListener("input", () => {
    const textoDigitado = campoBusca.value.toLowerCase().trim();
    let destinosEncontrados = 0;

    cardsDestino.forEach((card) => {
        const nomeDestino = card.querySelector("h2").textContent.toLowerCase();
        const corresponde = nomeDestino.includes(textoDigitado);

        card.hidden = !corresponde;

        if (corresponde) {
            destinosEncontrados++;
        }
    });

    mensagemSemResultados.hidden = destinosEncontrados > 0;
});
