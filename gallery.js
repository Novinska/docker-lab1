const gallery = document.querySelector(".gallery");
const track = gallery.querySelector(".gallery__track");
const slides = gallery.querySelectorAll(".gallery__image");
const prevButton = gallery.querySelector(".gallery__arrow--prev");
const nextButton = gallery.querySelector(".gallery__arrow--next");
const pagination = gallery.querySelector(".gallery__pagination");
const counter = gallery.querySelector(".gallery__counter");

let currentIndex = 0;

const formatNumber = (number) => String(number).padStart(2, "0");

const dots = Array.from(slides, (_, index) => {
  const dot = document.createElement("button");

  dot.type = "button";
  dot.classList.add("gallery__dot");
  dot.setAttribute("aria-label", `Фотографія ${index + 1}`);

  dot.addEventListener("click", () => showSlide(index));

  pagination.appendChild(dot);

  return dot;
});

function showSlide(index) {
  currentIndex = (index + slides.length) % slides.length;

  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  dots.forEach((dot, index) => {
    const isActive = index === currentIndex;

    dot.classList.toggle("gallery__dot--active", isActive);
    dot.setAttribute("aria-current", String(isActive));
  });

  counter.textContent = `${formatNumber(currentIndex + 1)} / ${formatNumber(slides.length)}`;
}

prevButton.addEventListener("click", () => {
  showSlide(currentIndex - 1);
});

nextButton.addEventListener("click", () => {
  showSlide(currentIndex + 1);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    showSlide(currentIndex - 1);
  }

  if (event.key === "ArrowRight") {
    showSlide(currentIndex + 1);
  }
});

let touchStartX = 0;

track.addEventListener(
  "touchstart",
  (event) => {
    touchStartX = event.changedTouches[0].clientX;
  },
  { passive: true },
);

track.addEventListener(
  "touchend",
  (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) < 50) return;

    showSlide(currentIndex + (difference > 0 ? 1 : -1));
  },
  { passive: true },
);

showSlide(0);
