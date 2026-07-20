// Exercise 1: Uderstanding Bubbling
document.getElementById("grandparent")?.addEventListener("click", () => {
    console.log("Grandparent clicked");
});
document.getElementById("parent")?.addEventListener("click", () => {
    console.log("Parent clicked");
});
document.getElementById("child")?.addEventListener("click", () => {
    console.log("Child clicked");
});
// Clicking Child logs: Child → Parent → Grandparent (bubbling up)

// Exercise 2: Event Delegation
// GOOD pattern — one listener on the parent, not one per item
const list = document.querySelector("ul");
if (list) {
    list.addEventListener("click", function(event) {
        if (event.target.matches("li")) {
            console.log("List item clicked:", event.target.textContent);
        }
    });
}

// Build: Delegated Task List
const taskList = document.createElement("ul");
taskList.id = "task-list";
document.body.appendChild(taskList);

function createTask(text) {
    const li = document.createElement("li");
    li.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

// ONE listener handles clicks on all current AND future tasks
taskList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {
        event.target.parentElement.remove();
    } else if (event.target.tagName === "LI") {
        event.target.classList.toggle("completed");
    }
});

createTask("Buy groceries");
createTask("Finish homework");
createTask("Walk the dog");
