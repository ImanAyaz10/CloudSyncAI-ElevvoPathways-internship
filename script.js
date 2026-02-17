const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        toggleBtn.textContent = "☀️";
    } else {
        toggleBtn.textContent = "🌙";
    }
});
/*const testimonials = document.querySelectorAll(".testimonial-card");
let index = 0;

function showTestimonial() {
    testimonials.forEach(card => card.classList.remove("active"));
    testimonials[index].classList.add("active");

    index++;
    if (index >= testimonials.length) {
        index = 0;
    }
}

setInterval(showTestimonial, 3000);*/

const track = document.querySelector(".carousel-track");
const slides = document.querySelectorAll(".testimonial-card");
let slideIndex = 0;

function moveSlide() {
    slideIndex++;
    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }

    track.style.transform = `translateX(-${slideIndex * 100}%)`;
}

setInterval(moveSlide, 3000);

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const update = () => {
        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = target / 200;

        if (current < target) {
            counter.innerText = (current + increment).toFixed(1);
            setTimeout(update, 10);
        } else {
            counter.innerText = target;
        }
    };

    update();
});

