const track = document.querySelector('.carousel__track');
const slides = document.querySelectorAll('.carousel__slide');
const carouselDots = document.querySelectorAll('.carousel .dot');
let index = 0;

function updateDots() {
  carouselDots.forEach(dot => dot.classList.remove('active'));
  carouselDots[index].classList.add('active');
}

function nextSlide() {
  index++;
  if (index >= slides.length) {
    index = 0;
  }

  track.style.transform = `translateX(-${index * 100}%)`;

  updateDots();
}

setInterval(nextSlide, 3000);
