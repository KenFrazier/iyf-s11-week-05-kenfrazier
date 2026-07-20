// Exercise 1: Basic Events
const button = document.createElement("button");
button.textContent = "Click Me";
document.body.appendChild(button);

button.addEventListener("click", function() {
    console.log("Button clicked!");
});

button.addEventListener("click", () => {
    console.log("Clicked again!");
});

function handleClick() {
    console.log("Handled!");
}
button.addEventListener("click", handleClick);
button.removeEventListener("click", handleClick);

// Build: Click Counter
const counterDisplay = document.createElement("p");
let count = 0;
counterDisplay.textContent = `Count: ${count}`;
document.body.appendChild(counterDisplay);

const incrementBtn = document.createElement("button");
incrementBtn.textContent = "+";
document.body.appendChild(incrementBtn);

const decrementBtn = document.createElement("button");
decrementBtn.textContent = "-";
document.body.appendChild(decrementBtn);

const resetBtn = document.createElement("button");
resetBtn.textContent = "Reset";
document.body.appendChild(resetBtn);

function updateDisplay() {
    counterDisplay.textContent = `Count: ${count}`;
}

incrementBtn.addEventListener("click", () => {
    count++;
    updateDisplay();
});

decrementBtn.addEventListener("click", () => {
    if (count > 0) {
        count--;
        updateDisplay();
    }
});

resetBtn.addEventListener("click", () => {
    count = 0;
    updateDisplay();
});
