function initOffersCarousel() {
  const offersSections = document.querySelectorAll('.offers');

  offersSections.forEach((section) => {
    const track = section.querySelector('.offers__track');
    const viewport = section.querySelector('.offers__viewport');
    const slides = section.querySelectorAll('.offers__slide');
    const dotsContainer = section.querySelector('.offers__dots');
    const nextBtn = section.querySelector('.offers__arrow--next');
    const prevBtn = section.querySelector('.offers__arrow--prev');

    if (!track || !viewport || slides.length === 0) return;

    let currentIndex = 0;

    function update() {
      const slideWidth = slides[0].offsetWidth;
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      const viewportWidth = viewport.offsetWidth;
      const totalWidth = (slides.length * slideWidth) + ((slides.length - 1) * gap);
      const maxScroll = Math.max(0, totalWidth - viewportWidth);

      const step = slideWidth + gap;
      const neededDots = Math.ceil(maxScroll / step) + 1;

      if (dotsContainer && dotsContainer.children.length !== neededDots) {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < neededDots; i++) {
          const dot = document.createElement('div');
          dot.classList.add('dot');
          dot.addEventListener('click', () => {
            currentIndex = i;
            update();
          });
          dotsContainer.appendChild(dot);
        }
      }

      if (currentIndex >= neededDots) currentIndex = neededDots - 1;

      let offset = currentIndex * step;
      if (offset > maxScroll) offset = maxScroll;

      track.style.transform = `translateX(-${offset}px)`;

      const allDots = dotsContainer.querySelectorAll('.dot');
      allDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });

      if (prevBtn) {
        prevBtn.classList.toggle('disabled', currentIndex === 0);
        prevBtn.disabled = currentIndex === 0;
      }
      if (nextBtn) {
        const isAtEnd = offset >= maxScroll;
        nextBtn.classList.toggle('disabled', isAtEnd);
        nextBtn.disabled = isAtEnd;
      }
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentIndex++;
        update();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
          currentIndex--;
          update();
        }
      });
    }

    window.addEventListener('resize', update);
    update();
  });
}

initOffersCarousel();
