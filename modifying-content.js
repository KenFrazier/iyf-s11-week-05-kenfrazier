const h1 = document.querySelector("h1");
console.log(h1.textContent);
h1.textContent = "New Title";

const article = document.querySelector("article");
console.log(article.innerHTML);
article.innerHTML = `
    <h2>Updated Article</h2>
    <p>This is new content.</p>
`;

const link = document.querySelector(".nav-link");
console.log(link.getAttribute("href"));
link.setAttribute("href", "https://example.com");

const container = document.querySelector(".container");
container.style.backgroundColor = "#f0f0f0";
container.style.padding = "30px";
container.style.borderRadius = "8px";

console.log(container.dataset.id);        // "123"
console.log(container.dataset.category);  // "tech"
container.dataset.newAttr = "value";       // creates data-new-attr="value" in HTML
