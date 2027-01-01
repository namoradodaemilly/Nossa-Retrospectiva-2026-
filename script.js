
document.addEventListener("DOMContentLoaded", () => {

    const capa = document.getElementById("capa");
    const livro = document.getElementById("livro");

    const intro = document.querySelector(".intro-page");
    const retrospectiva = document.getElementById("retrospectiva");
    const galeria = document.getElementById("galeria");
    const calendario = document.getElementById("calendario");

    const paginas = [intro, retrospectiva, galeria, calendario];

    function mostrarPagina(pagina) {
        paginas.forEach(item => {
            item.hidden = true;
            item.classList.remove("visible");
        });

        pagina.hidden = false;
        pagina.classList.add("visible");

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.getElementById("openBook").addEventListener("click", () => {
        capa.classList.add("opening");

        setTimeout(() => {
            capa.hidden = true;
            livro.classList.add("visible");
            mostrarPagina(intro);
        }, 1100);
    });

    document.getElementById("enterMemories").addEventListener("click", () => {
        mostrarPagina(retrospectiva);
    });

    const galleryButton = document.createElement("button");
    galleryButton.className = "gold-button";
    galleryButton.textContent = "Ver nossa galeria de memórias 💚💜";
    retrospectiva.appendChild(galleryButton);

    galleryButton.addEventListener("click", () => {
        mostrarPagina(galeria);
    });

    document.getElementById("openCalendar").addEventListener("click", () => {
        mostrarPagina(calendario);
    });

    document.getElementById("backToGallery").addEventListener("click", () => {
        mostrarPagina(galeria);
    });

    document.getElementById("backToLetter").addEventListener("click", () => {
        mostrarPagina(retrospectiva);
    });

    document.addEventListener("click", event => {
        if (event.target.matches(".photo-grid img, .calendar-memory img")) {
            window.open(event.target.src, "_blank");
        }
    });

    // Estado inicial
    capa.hidden = false;
    livro.classList.remove("visible");
    paginas.forEach(pagina => {
        pagina.hidden = true;
        pagina.classList.remove("visible");
    });

});
