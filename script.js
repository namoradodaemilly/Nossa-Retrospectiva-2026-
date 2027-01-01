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

    const senhaCorreta = "17022026";

    entrarSenha.addEventListener("click", () => {

        if (senhaInput.value === senhaCorreta) {

            telaSenha.style.display = "none";

        } else {

            erroSenha.textContent = "Ops! Essa não é nossa data especial. 💚";
            senhaInput.value = "";

        }

    });

    senhaInput.addEventListener("keypress", (evento) => {

        if (evento.key === "Enter") {
            entrarSenha.click();
        }

    });

});
