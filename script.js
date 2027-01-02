document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS PRINCIPAIS
    const capa = document.getElementById("capa");
    const livro = document.getElementById("livro");
    const botaoAbrir = document.getElementById("openBook");

    const paginas = document.querySelectorAll(".book-pages .page");

    // ABRIR O LIVRO
    if (botaoAbrir && capa && livro) {
        botaoAbrir.addEventListener("click", () => {

            capa.classList.add("opening");

            setTimeout(() => {
                capa.style.display = "none";
                livro.style.display = "block";

                mostrarPagina("introducao");

            }, 1100);

        });
    }

    // MOSTRAR UMA PÁGINA
    function mostrarPagina(id) {

        // Pausar todas as músicas ao trocar de página
document.querySelectorAll("audio").forEach(audio => {
    audio.pause();
});

        paginas.forEach(pagina => {
            pagina.classList.remove("visible");
        });

        const paginaSelecionada = document.getElementById(id);

        if (paginaSelecionada) {
            paginaSelecionada.classList.add("visible");
            paginaSelecionada.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }

    // BOTÕES DE NAVEGAÇÃO
    document.querySelectorAll("[data-page]").forEach(botao => {

        botao.addEventListener("click", () => {
            const destino = botao.dataset.page;
            mostrarPagina(destino);
        });

    });

// VOLTAR AO INÍCIO DA RETROSPECTIVA

const botaoVoltar = document.getElementById("voltarRetrospectiva");

if (botaoVoltar) {
    botaoVoltar.addEventListener("click", () => {

        document.querySelectorAll("audio").forEach(audio => {
            audio.pause();
            audio.currentTime = 0;
        });

        mostrarPagina("retrospectiva");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}
    
    // REVELAR MENSAGEM FINAL
    const botaoMensagem = document.getElementById("revelarMensagem");
    const mensagemFinal = document.getElementById("mensagemFinal");

    if (botaoMensagem && mensagemFinal) {

        botaoMensagem.addEventListener("click", () => {

            mensagemFinal.classList.add("aberta");

            botaoMensagem.style.display = "none";

            mensagemFinal.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

    }

    // ABRIR FOTOS DA GALERIA EM TAMANHO MAIOR
    document.addEventListener("click", evento => {

        if (
            evento.target.matches(".photo-grid img") ||
            evento.target.matches(".calendar-memory img")
        ) {
            window.open(evento.target.src, "_blank");
        }

    });

});




document.addEventListener("DOMContentLoaded", () => {

    const telaSenha = document.getElementById("telaSenha");
    const senhaInput = document.getElementById("senhaInput");
    const entrarSenha = document.getElementById("entrarSenha");
    const erroSenha = document.getElementById("erroSenha");

    if (!telaSenha || !senhaInput || !entrarSenha || !erroSenha) {
        console.error("Elementos da tela de senha não encontrados.");
        return;
    }

    const senhaCorreta = "17022026";

    if (sessionStorage.getItem("nossoCantinhoLiberado") === "sim") {
        telaSenha.style.display = "none";
    }

    function verificarSenha() {

        if (senhaInput.value === senhaCorreta) {

            sessionStorage.setItem("nossoCantinhoLiberado", "sim");

            telaSenha.classList.add("senha-saindo");

            setTimeout(() => {
                telaSenha.style.display = "none";
            }, 700);

        } else {

            erroSenha.textContent = "Senha incorreta, meu amor! Tenta novamente. 💚💜";

            senhaInput.value = "";
            senhaInput.focus();

        }

    }

    entrarSenha.addEventListener("click", verificarSenha);

    senhaInput.addEventListener("keypress", (evento) => {
        if (evento.key === "Enter") {
            verificarSenha();
        }
    });

});

// EMOJIS FLUTUANTES 💚💜

document.addEventListener("DOMContentLoaded", () => {

    const areaEmojis = document.getElementById("emojisFlutuantes");

    if (!areaEmojis) return;

    const emojis = ["💚", "💜", "✨", "🕷️", "🌷", "💍"];

    function criarEmoji() {

        const emoji = document.createElement("span");

        emoji.classList.add("emoji-flutuante");

        emoji.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        emoji.style.left = Math.random() * 100 + "%";

        emoji.style.fontSize =
            (Math.random() * 15 + 14) + "px";

        const duracao = Math.random() * 5 + 8;

        emoji.style.animationDuration = duracao + "s";

        areaEmojis.appendChild(emoji);

        setTimeout(() => {
            emoji.remove();
        }, duracao * 1000);

    }

    setInterval(criarEmoji, 900);

});
