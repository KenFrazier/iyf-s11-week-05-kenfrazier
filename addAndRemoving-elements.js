// Exercise 1: Creating Elements
const newParagraph = document.createElement("p");
newParagraph.textContent = "This is a new paragraph!";
newParagraph.className = "content highlight";

const article = document.querySelector("article");
article.appendChild(newParagraph);

const firstParagraph = article.querySelector("p");
article.insertBefore(newParagraph, firstParagraph);

article.prepend(newParagraph);
article.append(newParagraph);
firstParagraph.before(newParagraph);
firstParagraph.after(newParagraph);

// Exercise 2: Removing Elements
const container = document.querySelector(".container");
container.remove();

// Exercise 3: Cloning Elements
const navLink = document.querySelector(".nav-link");
const clone = navLink.cloneNode(true);
clone.textContent = "New Link";
document.body.appendChild(clone);

// Build: addNavItem function
function addNavItem(text, href) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = text;
    a.href = href;
    a.className = "nav-link";
    li.appendChild(a);

    let navList = document.querySelector(".nav-list");
    if (!navList) {
        document.body.appendChild(li);
    } else {
        navList.appendChild(li);
    }
}

addNavItem("Blog", "/blog");
addNavItem("Portfolio", "/portfolio");
