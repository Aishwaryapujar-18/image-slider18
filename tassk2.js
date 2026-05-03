let slides = document.querySelectorAll(".slide");
let next = document.querySelector(".next");
let prev = document.querySelector(".prev");
let dotsContainer = document.querySelector(".dots");
let toggle = document.querySelector(".theme-toggle");

let index = 0;
let interval;

/* Create dots */
slides.forEach((_, i) => {
    let dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");

    dot.onclick = () => {
        index = i;
        showSlide(index);
    };

    dotsContainer.appendChild(dot);
});

let dots = document.querySelectorAll(".dot");

/* Show slide */
function showSlide(i) {
    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));

    slides[i].classList.add("active");
    dots[i].classList.add("active");
}

/* Next / Prev */
function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
}

function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
}

next.onclick = nextSlide;
prev.onclick = prevSlide;

/* Auto slide */
function start() {
    interval = setInterval(nextSlide, 3000);
}
function stop() {
    clearInterval(interval);
}

let slider = document.getElementById("slider");
slider.addEventListener("mouseover", stop);
slider.addEventListener("mouseout", start);

start();

/* Swipe support */
let startX = 0;

slider.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});

slider.addEventListener("touchend", e => {
    let endX = e.changedTouches[0].clientX;

    if (startX > endX + 50) nextSlide();
    if (startX < endX - 50) prevSlide();
});

/* Dark/Light toggle */
toggle.onclick = () => {
    document.body.classList.toggle("light");
};