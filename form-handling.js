// Exercise: Complete Form Validation
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

if (nameInput) {
    nameInput.addEventListener("input", function(event) {
        const value = event.target.value;
        if (value.length < 2) {
            showError(nameInput, "Name must be at least 2 characters");
        } else {
            clearError(nameInput);
        }
    });
}

if (emailInput) {
    emailInput.addEventListener("input", function(event) {
        const value = event.target.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError(emailInput, "Please enter a valid email");
        } else {
            clearError(emailInput);
        }
    });
}

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        console.log("Form data:", data);

        if (isValid(data)) {
            showSuccess("Form submitted successfully!");
            form.reset();
        }
    });
}

function showError(input, message) {
    input.classList.add("error");
    let errorEl = input.nextElementSibling;
    if (!errorEl || !errorEl.classList.contains("error-message")) {
        errorEl = document.createElement("span");
        errorEl.className = "error-message";
        input.after(errorEl);
    }
    errorEl.textContent = message;
}

function clearError(input) {
    input.classList.remove("error");
    const errorEl = input.nextElementSibling;
    if (errorEl && errorEl.classList.contains("error-message")) {
        errorEl.remove();
    }
}

function isValid(data) {
    return data.name && data.name.length >= 2 &&
           /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || "");
}

function showSuccess(message) {
    alert(message);
}
