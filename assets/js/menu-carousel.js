const carousel = document.querySelector(".menu-carousel");

if (!(carousel instanceof HTMLElement)) {
    throw new Error("O carrossel do cardápio não foi encontrado.");
}

const track = carousel.querySelector(".menu-carousel-track");
const slides = Array.from(carousel.querySelectorAll(".menu-carousel-slide"));
const previousButton = carousel.querySelector("[data-carousel-previous]");
const nextButton = carousel.querySelector("[data-carousel-next]");
const toggleButton = carousel.querySelector("[data-carousel-toggle]");
const dots = Array.from(carousel.querySelectorAll(".menu-carousel-dot"));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (
    !(track instanceof HTMLElement) ||
    slides.length === 0 ||
    !(previousButton instanceof HTMLButtonElement) ||
    !(nextButton instanceof HTMLButtonElement) ||
    !(toggleButton instanceof HTMLButtonElement) ||
    dots.length !== slides.length
) {
    throw new Error("Os controles ou os itens do carrossel estão incompletos.");
}

let currentSlide = 0;
let manuallyPaused = reducedMotion.matches;
let intervalId;

const showSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, dotIndex) => {
        if (dotIndex === currentSlide) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });
};

const updateAutoplay = () => {
    window.clearInterval(intervalId);
    intervalId = undefined;

    if (!manuallyPaused && !document.hidden) {
        intervalId = window.setInterval(() => showSlide(currentSlide + 1), 5000);
    }

    toggleButton.textContent = manuallyPaused ? "Continuar" : "Pausar";
    toggleButton.setAttribute("aria-pressed", String(manuallyPaused));
};

previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
});
toggleButton.addEventListener("click", () => {
    manuallyPaused = !manuallyPaused;
    updateAutoplay();
});
reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
        manuallyPaused = true;
    }
    updateAutoplay();
});
document.addEventListener("visibilitychange", updateAutoplay);

showSlide(currentSlide);
updateAutoplay();
