// Srart slider
const wrapper = document.querySelector('.cards-wrapper');
  const slides = document.querySelectorAll('.cards');
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');

  let currentSlide = 0;

  nextBtn.addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
      currentSlide++;
      updateSlider();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) {
      currentSlide--;
      updateSlider();
    }
  });

  function updateSlider() {
    wrapper.style.transform = `translateX(-${100 * currentSlide}%)`;
  }

  window.addEventListener('resize', updateSlider);