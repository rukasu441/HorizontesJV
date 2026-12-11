// Elementos da página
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

// Array para armazenar os destinos e as viagens
let destinos = [];
let viagens = [];

// Converte numéros para valor brasileiro
function formatarMoeda(valor) {
    // toLocalString formata o número seguindo o local (BR)
    return valor.toLocaleString("pt-BR", {
        // style currency indica que será tratado como dinheiro
        style: "currency",
        currency: "BRL"
    });
}

// Função para carregar os destinos do arquivo JSON
// .then/.catch != if/else por servir para carregar arquivos que demoram (BD/JSON)
function carregarDestinos() {
    // Conecta o JSON 
    fetch("data/viagens.json")
        // .then()= o que fazer se der certo
        .then((resposta) => {
            // Se a resposta não for ok, aparece um erro
            if (!resposta.ok) {
                throw new Error("Arquivo de destinos não encontrado");
            }
            // Se der certo, converte a resposta para JSON
            return resposta.json();
        })
        // dados= o conteúdo do JSON
        .then((dados) => {
            // guarda os dados na array global "destinos"
            destinos = dados;
            // Percorre cada destino do array e cria uma opção no select do HTML
            dados.forEach((destino) => {
                const opcao = document.createElement("option");
                opcao.value = destino.id;
                opcao.textContent = `${destino.nome} - ${formatarMoeda(destino.precoPorPessoa)}`;
                seletorDestino.appendChild(opcao);
            });
            // Esconde a msg de erro já que o JSON deu certo
            mensagemErro.hidden = true;
            // Renderiza a lista de opções de viagens
            renderizarLista();
        })
        // .catch()= o que fazer se der erro
        .catch(() => {
            mensagemErro.hidden = false;
        });
}

// Calcula o resumo da lista, no topo
function atualizarTotais() {
    // Zera os totais antes de recalcular
    let total = 0;
    let reservado = 0;

    // Percorre cada viagem da lista
    viagens.forEach((viagem) => {
        // Procura o destino correspondente ao id da viagem na array de destinos
        const destino = destinos.find((item) => item.id === viagem.destinoId);
        // Se não encontrar o destino, ignora a viagem
        if (!destino) {
            return;
        }
        // Calcula o custo da viagem multiplicando o preço por pessoa pelo número de pessoas
        const custo = destino.precoPorPessoa * viagem.pessoas;
        // Soma o custo da viagem ao total geral
        total += custo;
        // Se a viagem estiver marcada como reservada, soma o custo ao total reservado
        if (viagem.reservado) {
            reservado += custo;
        }
    });

// Atualiza os elementos do HTML com os valores calculados, formatados como moeda
    totalGeral.textContent = formatarMoeda(total);
    totalFeito.textContent = formatarMoeda(reservado);
    totalFalta.textContent = formatarMoeda(total - reservado);
}

// Função principal
// Renderiza a lista após receber os dados do usuário
function renderizarLista() {
    // Limpa a lista antes de renderizar novamente
    lista.replaceChildren();
    // Esconde a msg "Nenhuma viagem no roteiro" qnd houver viagens
    listaVazia.hidden = viagens.length > 0;
    // Mostra o botão "Limpar lista" somente quando houver viagens
    botaoLimpar.hidden = viagens.length === 0;

    // Mesma função de atualizarTotais, mas agora renderizando a lista de viagens
    viagens.forEach((viagem) => {
        const destino = destinos.find((item) => item.id === viagem.destinoId);
        if (!destino) {
            return;
        }

        // Cria um item da lista
        const item = document.createElement("li");
        // Define o css se o item é reservado ou não
        item.className = `collection-item rl-item${viagem.reservado ? " reservado" : ""}`;

        // Cria a área que vai ter o conteúdo
        const conteudo = document.createElement("div");
        // Define o css do conteúdo
        conteudo.className = "rl-item-conteudo";

        // Cria o espaço que vai ter o nome do destino e o número de pessoas
        // strong= negrito
        const nome = document.createElement("strong");
        // Monta um texto que vai ter o destino e o número de pessoas
        // Adiciona "s" em "pessoas" caso haja mais de 1 pessoa
        // ? : Ternário
        nome.textContent = `${destino.nome} - ${viagem.pessoas} pessoa${viagem.pessoas > 1 ? "s" : ""}`;

        // Cria o espaço que vai ter o custo da viagem
        // span= elemento de texto
        const custo = document.createElement("span");
        // Calcula o custo da viagem multiplicando o preço por pessoa pelo número de pessoas
        // Usa a função formatarMoeda para exibir o valor como moeda brasileira
        custo.textContent = formatarMoeda(destino.precoPorPessoa * viagem.pessoas);
        // Adiciona o nome e o custo dentro do elemtento "conteudo"
        conteudo.append(nome, custo);

        // Se houver nota
        if (viagem.nota) {
            // Cria o espaço que vai ter a nota da viagem
            const nota = document.createElement("span");
            // Define o css da nota
            nota.className = "rl-item-nota";
            // Adiciona a nota ao conteúdo do item da lista
            nota.textContent = viagem.nota;
            // Adiciona a nota dentro do elemtento "conteudo"
            conteudo.appendChild(nota);
        }
 
        // Cria a área dos botões
        const acoes = document.createElement("div");
        // Define o css da área dos botões
        acoes.className = "rl-item-acoes";

        // Cria o botão de marcar/desmarcar como reservado
        const botaoReservado = document.createElement("button");
        // Define o css do botão
        botaoReservado.type = "button";
        botaoReservado.className = "btn-small";
        // Define o texto do botão
        // A viagem está reservada? Se sim, troca o texto para desmarcar, senão, mantém como reservado
        botaoReservado.textContent = viagem.reservado ? "Desmarcar" : "Reservado";

        // Ao botão ser pressionado
        botaoReservado.addEventListener("click", () => {
            // Inverte o valor da propriedade "reservado" da viagem
            viagem.reservado = !viagem.reservado;
            // Usa renderizarLista() para atualizar a lista
            renderizarLista();
        });

        // Cria o botão de reover viagem
        const botaoRemover = document.createElement("button");
        // Define o css do botão
        botaoRemover.type = "button";
        botaoRemover.className = "btn-small rl-remover";
        // Define o texto do botão
        botaoRemover.textContent = "Remover";
        // Ao botão ser pressionado
        botaoRemover.addEventListener("click", () => {
            // Filtra a array de viagens, removendo a viagem que foi clicada
            viagens = viagens.filter((itemNaLista) => itemNaLista.id !== viagem.id);
            // Atualiza a lista
            renderizarLista();
        });

        // Adiciona os botões na área dos botões
        acoes.append(botaoReservado, botaoRemover);
        // Adiciona as info e os botões no item da lista
        item.append(conteudo, acoes);
        // Adiciona o item na lista
        lista.appendChild(item);
    });

    // Atualiza o resumo da lista no topo
    atualizarTotais();
}

// Executa quando o formulário é enviado
form.addEventListener("submit", (evento) => {
    // Evita que a página seja recarregada ao enviar o formulário
    evento.preventDefault();

    // Pega o id do destino
    const destinoId = seletorDestino.value;
    // Transforma o valor do campo (texto) em número inteiro, base 10
    const pessoas = Number.parseInt(campoPessoas.value, 10);

    // Se o destino não for escolhido ou o número de pessoas não for válido, mostra um alerta e retorna
    if (!destinoId || !Number.isInteger(pessoas) || pessoas < 1 || pessoas > 20) {
        window.alert("Escolha um destino e informe entre 1 e 20 pessoas.");
        return;
    }

    // Adiciona viagem ao array de "viagens"
    viagens.push({
        // Gera um id único para a viagem
        id: crypto.randomUUID(),
        destinoId,
        pessoas,
        // Pega o valor e remove os espaços no início e fim
        nota: campoNota.value.trim(),
        // De início, define a viagem como não reservada
        reservado: false
    });

    // Atualiza a lista de viagens
    renderizarLista();
    // Limpa o formulário
    form.reset();
    // Define o campo de pessoas como 1
    campoPessoas.value = "1";
});

// Botão limpar
botaoLimpar.addEventListener("click", () => {
    // Remove todas as viagens da array
    viagens = [];
    // Atualiza a lista de viagens
    renderizarLista();
});

// Carrega destinos do JSON e coloca como opção do formulário
carregarDestinos();
// Renderiza a lista de viagens ao carregar a página
renderizarLista();
