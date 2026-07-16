// 1. Select the header, then navigate to the nav inside it
const header = document.querySelector("header");
const navInsideHeader = header.querySelector("nav");
// or, since nav is a direct child: header.firstElementChild (if nav is first)

// 2. Select the first nav-link, then get its parent li
const firstNavLink = document.querySelector(".nav-link");
const parentLi = firstNavLink.parentElement;

// 3. Select the article, then get its next sibling (section)
const article = document.querySelector("article");
const nextSection = article.nextElementSibling;

// 4. Select the ul, then get all its child li elements
const ul = document.querySelector("ul");
const liItems = ul.children; // HTMLCollection of <li> elements
// or: const liItems = ul.querySelectorAll("li"); // NodeList, works too

// 5. Start from the footer and navigate up to the body
const footer = document.querySelector("footer");
const body = footer.parentElement; // if footer is a direct child of body
// If there's nesting, you may need to keep chaining .parentElement,
// or just use: document.body directly
