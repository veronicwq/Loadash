const sliderInput = document.querySelector(".slider__input");
const sliderImage = document.querySelector(".slider__image");

function resizeImage(value) {
  const scale = 0.5 + value / 100;
  sliderImage.style.transform = `scale(${scale})`;
}

function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

const debouncedResize = debounce(
  (event) => resizeImage(event.target.value),
  100,
);
sliderInput.addEventListener("input", debouncedResize);
