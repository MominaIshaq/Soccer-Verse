let onSlide = false;

window.addEventListener("load", () => {
  autoSlide();

  const buttonPrev = document.querySelector(".carousel_button__prev");
  const buttonNext = document.querySelector(".carousel_button__next");
  buttonPrev.addEventListener("click", () => slide(getItemActiveIndex() - 1));
  buttonNext.addEventListener("click", () => slide(getItemActiveIndex() + 1));
});

function autoSlide() {
  setInterval(() => {
    slide(getItemActiveIndex() + 1);
  }, 3000);
}

function slide(toIndex) {
  if (onSlide) return;
  onSlide = true;

  const itemsArray = Array.from(document.querySelectorAll(".carousel_item"));
  const itemActive = document.querySelector(".carousel_item__active");
  const itemActiveIndex = itemsArray.indexOf(itemActive);

  if (toIndex >= itemsArray.length) toIndex = 0;
  if (toIndex < 0) toIndex = itemsArray.length - 1;

  const newItemActive = itemsArray[toIndex];

  // Remove active from current, add to new
  itemActive.classList.remove("carousel_item__active");
  newItemActive.classList.add("carousel_item__active");

  // Wait for CSS opacity transition (~600ms) before allowing next slide
  setTimeout(() => {
    onSlide = false;
  }, 600);
}

function getItemActiveIndex() {
  const itemsArray = Array.from(document.querySelectorAll(".carousel_item"));
  const itemActive = document.querySelector(".carousel_item__active");
  return itemsArray.indexOf(itemActive);
}
