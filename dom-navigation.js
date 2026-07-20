const header = document.querySelector("header");
const nav = header.querySelector("nav");

console.log(nav)

const firstNavLink = document.querySelector(".nav-link");
const parentLi = firstNavLink.parentElement;

console.log(parentLi)

const article = document.querySelector("article");
const nextSelection = article.nextElementSibling;

console.log(nextSelection);

const ul = document.querySelector("ul");
const listItems = ul.querySelectorAll("li");

console.log(listItems)

const footer = document.querySelector("footer");
let el = footer;
while (el.parentElement) {
    el = el.parentElement;
}
console.log(el); 
