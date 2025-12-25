// Reveal sections on scroll
const sections = document.querySelectorAll("section");

const revealOnScroll = () => {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < window.innerHeight - 120) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Toggle love note
const button = document.getElementById("openNote");
const note = document.querySelector(".note");

button.addEventListener("click", () => {
    note.classList.toggle("hidden");
    button.textContent = note.classList.contains("hidden")
        ? "Tap to read something meant for you 🤍"
        : "Close note";
});
