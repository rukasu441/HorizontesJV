const slides = document.querySelectorAll(".banner-slide");
const caixaPontos = document.querySelector(".banner-pontos");
const banner = document.querySelector(".home-banner");

let atual = 0;
let timer = null;

slides.forEach((slide, i) => {
    const bolinha = document.createElement("button");
    bolinha.type = "button";
    bolinha.setAttribute("aria-label", "Ir para o destino " + (i + 1));
    bolinha.addEventListener("click", () => { mostrar(i); reiniciar(); });
    caixaPontos.appendChild(bolinha);
});
const pontos = caixaPontos.querySelectorAll("button");

function mostrar(numero) {
    atual = (numero + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("ativo", i === atual));
    pontos.forEach((p, i) => p.classList.toggle("ativo", i === atual));
}

function iniciar() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(() => mostrar(atual + 1), 5000);
}
function parar() { clearInterval(timer); }
function reiniciar() { parar(); iniciar(); }

document.querySelector(".anterior").addEventListener("click", () => { mostrar(atual - 1); reiniciar(); });
document.querySelector(".proxima").addEventListener("click", () => { mostrar(atual + 1); reiniciar(); });

banner.addEventListener("mouseenter", parar);
banner.addEventListener("mouseleave", iniciar);

mostrar(0);
iniciar();

const destinosBusca = [
    { nome: "Porto de Galinhas",    link: "detalhes/lugar.html" },
    { nome: "Miami",                link: "detalhes/lugar2.html" },
    { nome: "Los Angeles",          link: "detalhes/lugar3.html" },
    { nome: "Cataratas do Niágara", link: "detalhes/lugar4.html" },
    { nome: "Rio de Janeiro",       link: "detalhes/lugar5.html" },
    { nome: "Paris",                link: "detalhes/lugar6.html" },
    { nome: "Londres",              link: "detalhes/lugar7.html" },
    { nome: "Roma",                 link: "detalhes/lugar8.html" },
    { nome: "Tóquio",               link: "detalhes/lugar9.html" }
];

const formBusca = document.querySelector(".home-busca");
const campoBusca = formBusca.querySelector("input");
const listaSugestoes = document.getElementById("sugestoes");
const avisoBusca = document.getElementById("busca-aviso");

function limpar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function procurar(texto) {
    const t = limpar(texto);
    if (!t) return [];
    return destinosBusca.filter((d) => limpar(d.nome).includes(t));
}

campoBusca.addEventListener("input", () => {
    avisoBusca.hidden = true;
    const achados = procurar(campoBusca.value);

    listaSugestoes.innerHTML = "";
    achados.forEach((d) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = d.link;
        a.textContent = d.nome;
        li.appendChild(a);
        listaSugestoes.appendChild(li);
    });
    listaSugestoes.hidden = achados.length === 0;
});

formBusca.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const texto = campoBusca.value.trim();
    if (!texto) return;

    const achados = procurar(texto);
    if (achados.length > 0) {
        window.location.href = achados[0].link;
    } else {
        listaSugestoes.hidden = true;
        avisoBusca.textContent = 'Nenhum destino encontrado para "' + texto + '". Tente outro nome.';
        avisoBusca.hidden = false;
    }
});

document.addEventListener("click", (evento) => {
    if (!evento.target.closest(".home-busca-caixa")) listaSugestoes.hidden = true;
});

const formNewsletter = document.querySelector(".newsletter-form");
const campoEmail = document.getElementById("newsletter-email");
const msgNewsletter = document.getElementById("newsletter-msg");

formNewsletter.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const email = campoEmail.value.trim();

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailValido) {
        msgNewsletter.textContent = "Digite um e-mail válido, como nome@exemplo.com.";
        msgNewsletter.className = "newsletter-msg erro";
        campoEmail.focus();
        return;
    }

    msgNewsletter.textContent = "Inscrição feita! Obrigado, " + email + ".";
    msgNewsletter.className = "newsletter-msg ok";
    formNewsletter.reset();
});