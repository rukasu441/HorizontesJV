const form = document.getElementById("form-tarefa");
const seletorDestino = document.getElementById("sel-viagem");
const campoPessoas = document.getElementById("qtd-pessoas");
const campoNota = document.getElementById("nota");
const lista = document.getElementById("lista-tarefas");
const listaVazia = document.getElementById("lista-vazia");
const botaoLimpar = document.getElementById("btn-limpar");
const mensagemErro = document.getElementById("erro-json");
const totalGeral = document.getElementById("total-geral");
const totalFeito = document.getElementById("total-feito");
const totalFalta = document.getElementById("total-falta");

let destinos = [];
let viagens = [];

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function carregarDestinos() {
    fetch("data/viagens.json")
        .then((resposta) => {
            if (!resposta.ok) {
                throw new Error("Arquivo de destinos não encontrado");
            }
            return resposta.json();
        })
        .then((dados) => {
            destinos = dados;
            dados.forEach((destino) => {
                const opcao = document.createElement("option");
                opcao.value = destino.id;
                opcao.textContent = `${destino.nome} - ${formatarMoeda(destino.precoPorPessoa)}`;
                seletorDestino.appendChild(opcao);
            });
            mensagemErro.hidden = true;
            renderizarLista();
        })
        .catch(() => {
            mensagemErro.hidden = false;
        });
}

function atualizarTotais() {
    let total = 0;
    let reservado = 0;

    viagens.forEach((viagem) => {
        const destino = destinos.find((item) => item.id === viagem.destinoId);
        if (!destino) {
            return;
        }
        const custo = destino.precoPorPessoa * viagem.pessoas;
        total += custo;
        if (viagem.reservado) {
            reservado += custo;
        }
    });

    totalGeral.textContent = formatarMoeda(total);
    totalFeito.textContent = formatarMoeda(reservado);
    totalFalta.textContent = formatarMoeda(total - reservado);
}

function renderizarLista() {
    lista.replaceChildren();
    listaVazia.hidden = viagens.length > 0;
    botaoLimpar.hidden = viagens.length === 0;

    viagens.forEach((viagem) => {
        const destino = destinos.find((item) => item.id === viagem.destinoId);
        if (!destino) {
            return;
        }

        const item = document.createElement("li");
        item.className = `collection-item rl-item${viagem.reservado ? " reservado" : ""}`;

        const conteudo = document.createElement("div");
        conteudo.className = "rl-item-conteudo";

        const nome = document.createElement("strong");
        nome.textContent = `${destino.nome} - ${viagem.pessoas} pessoa${viagem.pessoas > 1 ? "s" : ""}`;

        const custo = document.createElement("span");
        custo.textContent = formatarMoeda(destino.precoPorPessoa * viagem.pessoas);
        conteudo.append(nome, custo);

        if (viagem.nota) {
            const nota = document.createElement("span");
            nota.className = "rl-item-nota";
            nota.textContent = viagem.nota;
            conteudo.appendChild(nota);
        }

        const acoes = document.createElement("div");
        acoes.className = "rl-item-acoes";

        const botaoReservado = document.createElement("button");
        botaoReservado.type = "button";
        botaoReservado.className = "btn-small";
        botaoReservado.textContent = viagem.reservado ? "Desmarcar" : "Reservado";
        botaoReservado.addEventListener("click", () => {
            viagem.reservado = !viagem.reservado;
            renderizarLista();
        });

        const botaoRemover = document.createElement("button");
        botaoRemover.type = "button";
        botaoRemover.className = "btn-small rl-remover";
        botaoRemover.textContent = "Remover";
        botaoRemover.addEventListener("click", () => {
            viagens = viagens.filter((itemNaLista) => itemNaLista.id !== viagem.id);
            renderizarLista();
        });

        acoes.append(botaoReservado, botaoRemover);
        item.append(conteudo, acoes);
        lista.appendChild(item);
    });

    atualizarTotais();
}

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const destinoId = seletorDestino.value;
    const pessoas = Number.parseInt(campoPessoas.value, 10);

    if (!destinoId || !Number.isInteger(pessoas) || pessoas < 1 || pessoas > 20) {
        window.alert("Escolha um destino e informe entre 1 e 20 pessoas.");
        return;
    }

    viagens.push({
        id: crypto.randomUUID(),
        destinoId,
        pessoas,
        nota: campoNota.value.trim(),
        reservado: false
    });

    renderizarLista();
    form.reset();
    campoPessoas.value = "1";
});

botaoLimpar.addEventListener("click", () => {
    viagens = [];
    renderizarLista();
});

carregarDestinos();
renderizarLista();
