
document.addEventListener("DOMContentLoaded", () => {

    const capa = document.getElementById("capa");
    const livro = document.getElementById("livro");
    const botaoAbrir = document.getElementById("openBook");

    const paginas = document.querySelectorAll(".book-pages .page");

    // Abrir o livro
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

    // Navegação entre capítulos
    function mostrarPagina(id) {

        paginas.forEach(pagina => {
            pagina.classList.remove("visible");
        });

        const destino = document.getElementById(id);

        if (destino) {
            destino.classList.add("visible");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }

    }

    // Botões de navegação
    document.querySelectorAll("[data-page]").forEach(botao => {

        botao.addEventListener("click", () => {

            mostrarPagina(botao.dataset.page);

        });

    });

    // Revelar mensagem final
    const botaoMensagem = document.getElementById("revelarMensagem");
    const mensagem = document.getElementById("mensagemFinal");

    if (botaoMensagem && mensagem) {

        botaoMensagem.addEventListener("click", () => {

            mensagem.classList.add("aberta");

            botaoMensagem.style.display = "none";

            mensagem.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

    }

    // Ampliar fotografias da galeria
    document.querySelectorAll(".photo-grid img").forEach(foto => {

        foto.addEventListener("click", () => {
            window.open(foto.src, "_blank");
        });

    });

    // Ampliar fotografias do calendário
    document.addEventListener("click", event => {

        if (event.target.matches(".calendar-memory img")) {
            window.open(event.target.src, "_blank");
        }

    });

});
