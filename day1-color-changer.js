// Day 1: Color Changer
// Generates a random hex color and applies it to all h1, h2, h3 elements

function getRandomHexColor() {
  const randomNum = Math.floor(Math.random() * 0xffffff);
  const hex = randomNum.toString(16).padStart(6, "0");
  return `#${hex}`;
}

function changeHeadingColors() {
  const color = getRandomHexColor();
  const headings = document.querySelectorAll("h1, h2, h3");

  headings.forEach((heading) => {
    heading.style.color = color;
  });

  console.log(`Applied color: ${color}`);
}

const button = document.getElementById("colorBtn");
button.addEventListener("click", changeHeadingColors);
