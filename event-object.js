// Exercise: Using Event Properties
document.addEventListener("click", function(event) {
    console.log("Target:", event.target);
    console.log("Current Target:", event.currentTarget);
    console.log("Type:", event.type);
    console.log("Position:", event.clientX, event.clientY);
});

// Build: Keyboard Shortcuts
document.addEventListener("keydown", function(event) {
    // Ctrl+S: show "Saved!" alert, prevent browser save dialog
    if (event.ctrlKey && event.key === "s") {
        event.preventDefault();
        alert("Saved!");
    }

    // Escape: clear all form inputs
    if (event.key === "Escape") {
        const inputs = document.querySelectorAll("input");
        inputs.forEach(input => input.value = "");
    }

    // Ctrl+Enter: submit form
    if (event.ctrlKey && event.key === "Enter") {
        const form = document.querySelector("form");
        if (form) {
            form.requestSubmit(); // triggers submit event + validation
        }
    }
});
