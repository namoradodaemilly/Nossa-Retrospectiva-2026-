document.addEventListener("DOMContentLoaded", () => {

    const openBook = document.getElementById("openBook");
    const enterMemories = document.getElementById("enterMemories");

    const cover = document.getElementById("capa");
    const book = document.getElementById("livro");
    const intro = document.querySelector(".intro-page");

    const retrospective = document.getElementById("retrospectiva");
    const gallery = document.getElementById("galeria");
    const calendar = document.getElementById("calendario");

    const backToLetter = document.getElementById("backToLetter");
    const backToGallery = document.getElementById("backToGallery");
    const openCalendar = document.getElementById("openCalendar");

    // Abrir o livro
    openBook.addEventListener("click", () => {
        cover.classList.add("opening");

        setTimeout(() => {
            cover.style.display = "none";
            book.classList.add("visible");
            intro.style.display = "block";
            intro.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 1100);
    });

    // Navegação entre capítulos
    function mostrarPagina(pagina) {
        const paginas = [
            intro,
            retrospective,
            gallery,
            calendar
        ];

        paginas.forEach(item => {
            if (item) {
                item.style.display = "none";
                item.classList.remove("visible");
            }
        });

        pagina.style.display = "block";
        pagina.classList.add("visible");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Entrar na retrospectiva
    enterMemories.addEventListener("click", () => {
        mostrarPagina(retrospective);
    });

    // Botão para abrir a galeria
    const galleryButton = document.createElement("button");

    galleryButton.className = "gold-button";
    galleryButton.textContent = "Ver nossa galeria de memórias 💚💜";

    retrospective.appendChild(galleryButton);

    galleryButton.addEventListener("click", () => {
        mostrarPagina(gallery);
    });

    // Abrir calendário
    openCalendar.addEventListener("click", () => {
        mostrarPagina(calendar);
    });

    // Voltar para a galeria
    backToGallery.addEventListener("click", () => {
        mostrarPagina(gallery);
    });

    // Voltar para a carta
    backToLetter.addEventListener("click", () => {
        mostrarPagina(retrospective);
    });

    // Ampliar fotografias da galeria
    document.querySelectorAll(".photo-grid img").forEach(photo => {
        photo.addEventListener("click", () => {
            window.open(photo.src, "_blank");
        });
    });

    // Ampliar fotografias do calendário
    document.addEventListener("click", event => {
        if (event.target.matches(".calendar-memory img")) {
            window.open(event.target.src, "_blank");
        }
    });

});
