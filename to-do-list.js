// DOM Elements
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const itemsLeft = document.getElementById("items-left");
const filters = document.querySelectorAll(".filter");
const clearCompletedBtn = document.getElementById("clear-completed");

// State
let todos = [];
let currentFilter = "all";
let nextId = 1;

// Functions
function createTodoElement(todo) {
    const li = document.createElement("li");
    li.dataset.id = todo.id;
    if (todo.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.className = "todo-text";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    li.appendChild(span);
    li.appendChild(deleteBtn);
    return li;
}

function renderTodos() {
    todoList.innerHTML = "";

    const filtered = todos.filter(todo => {
        if (currentFilter === "active") return !todo.completed;
        if (currentFilter === "completed") return todo.completed;
        return true;
    });

    filtered.forEach(todo => {
        todoList.appendChild(createTodoElement(todo));
    });

    updateStats();
}

function addTodo(text) {
    todos.push({ id: nextId++, text, completed: false });
    renderTodos();
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) todo.completed = !todo.completed;
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
}

function updateStats() {
    const remaining = todos.filter(t => !t.completed).length;
    itemsLeft.textContent = `${remaining} item${remaining !== 1 ? "s" : ""} left`;
}

function filterTodos(filter) {
    currentFilter = filter;
    filters.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    renderTodos();
}

// Event Listeners
form.addEventListener("submit", function(event) {
    event.preventDefault();
    const text = input.value.trim();
    if (text === "") return;
    addTodo(text);
    input.value = "";
});

todoList.addEventListener("click", function(event) {
    const li = event.target.closest("li");
    if (!li) return;
    const id = Number(li.dataset.id);

    if (event.target.classList.contains("delete-btn")) {
        deleteTodo(id);
    } else if (event.target.classList.contains("todo-text")) {
        toggleTodo(id);
    }
});

filters.forEach(btn => {
    btn.addEventListener("click", () => filterTodos(btn.dataset.filter));
});

clearCompletedBtn.addEventListener("click", function() {
    todos = todos.filter(t => !t.completed);
    renderTodos();
});


todoList.addEventListener("dblclick", function(event) {
    if (!event.target.classList.contains("todo-text")) return;

    const li = event.target.closest("li");
    const id = Number(li.dataset.id);
    const todo = todos.find(t => t.id === id);

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = todo.text;
    editInput.className = "edit-input";

    li.replaceChild(editInput, event.target);
    editInput.focus();

    function saveEdit() {
        const newText = editInput.value.trim();
        if (newText) todo.text = newText;
        renderTodos();
    }

    editInput.addEventListener("keydown", function(e) {
        if (e.key === "Enter") saveEdit();
        if (e.key === "Escape") renderTodos();
    });

    editInput.addEventListener("blur", saveEdit);
});

renderTodos();
