
const openBook = document.getElementById("openBook");
const enterMemories = document.getElementById("enterMemories");

const cover = document.getElementById("capa");
const book = document.getElementById("livro");
const retrospective = document.getElementById("retrospectiva");

// Abrir a capa do livro
openBook.addEventListener("click", () => {
    cover.classList.add("opening");

    setTimeout(() => {
        cover.style.display = "none";
        book.classList.add("visible");
    }, 1100);
});

// Entrar na retrospectiva
enterMemories.addEventListener("click", () => {
    retrospective.classList.add("visible");

    enterMemories.textContent = "Nossa história continua 💚💜";

    enterMemories.disabled = true;
});
