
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
    }, 1100);
});

// Entrar na retrospectiva
enterMemories.addEventListener("click", () => {
    intro.style.display = "none";
    retrospective.classList.add("visible");

    retrospective.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Criar botão para abrir a galeria
const galleryButton = document.createElement("button");

galleryButton.className = "gold-button";
galleryButton.textContent = "Ver nossa galeria de memórias 💚💜";

retrospective.appendChild(galleryButton);

// Abrir galeria
galleryButton.addEventListener("click", () => {
    retrospective.style.display = "none";
    gallery.style.display = "block";
    gallery.classList.add("visible");

    gallery.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Abrir calendário
openCalendar.addEventListener("click", () => {
    gallery.style.display = "none";
    calendar.style.display = "block";
    calendar.classList.add("visible");

    calendar.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Voltar para a galeria
backToGallery.addEventListener("click", () => {
    calendar.style.display = "none";
    calendar.classList.remove("visible");

    gallery.style.display = "block";
    gallery.classList.add("visible");

    gallery.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Voltar para a carta
backToLetter.addEventListener("click", () => {
    gallery.style.display = "none";
    gallery.classList.remove("visible");

    retrospective.style.display = "block";
    retrospective.classList.add("visible");

    retrospective.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Ampliar fotografias da galeria
document.querySelectorAll(".photo-grid img").forEach((photo) => {
    photo.addEventListener("click", () => {
        window.open(photo.src, "_blank");
    });
});

// Ampliar fotografias do calendário
document.addEventListener("click", (event) => {
    if (event.target.matches(".calendar-memory img")) {
        window.open(event.target.src, "_blank");
    }
});
