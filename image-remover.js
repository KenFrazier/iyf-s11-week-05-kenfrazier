document.querySelector("#remove-images").addEventListener("click", () => {
  const images = document.querySelectorAll("img");
  images.forEach((img) => img.remove());
});
