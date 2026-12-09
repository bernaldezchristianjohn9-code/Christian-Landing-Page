
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;

function showSlide(index) {
    slides.forEach(slide =>
        slide.classList.remove("active")
    );

    dots.forEach(dot =>
        dot.classList.remove("active")
    );

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    currentIndex = index;
}

document.getElementById("next").onclick = () => {
    showSlide((currentIndex + 1) % slides.length);
};

document.getElementById("prev").onclick = () => {
    showSlide(
        (currentIndex - 1 + slides.length) % slides.length
    );
};

dots.forEach((dot, index) => {
    dot.onclick = () => showSlide(index);
});

// Automatic slideshow
setInterval(() => {
    showSlide((currentIndex + 1) % slides.length);
}, 5000);
