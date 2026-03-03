function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

//Завдання 1
const range = document.querySelector(".slider__input");
const image = document.querySelector(".slider__image");

const handleResize = debounce(function (event) {
  const value = event.target.value;
  const size = 100 + value * 2;
  image.style.width = size + "px";
  image.style.height = size + "px";
}, 100);

range.addEventListener("input", handleResize);

//Завдання 2
const box = document.getElementById("box");

const moveBox = _.debounce(function (event) {
  box.style.left = event.pageX + "px";
  box.style.top = event.pageY + "px";
}, 100);

document.addEventListener("mousemove", moveBox);
