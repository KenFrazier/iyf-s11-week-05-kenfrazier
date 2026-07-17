const source = document.getElementById("source");
const copyBtn = document.getElementById("copyBtn");
const target = document.getElementById("target");

copyBtn.addEventListener("click", function () {
 target.textContent = source.textContent
});
