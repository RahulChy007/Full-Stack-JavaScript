const form = document.querySelector("form");
const todos = document.querySelector(".todos");
const input = document.getElementById("todoInput"); // Changed to get input by ID
const saved = document.querySelector(".saved");

function addTodo() {
    const text = input.value.trim(); // Trimmed to remove leading/trailing spaces
    if (text !== "") { // Check if input is not empty
        const todoItem = document.createElement("div");
        todoItem.classList.add("todo-item"); // Added a class for styling
        todoItem.innerHTML = `
            <span>${text}</span>
            <div class="delete">x</div>
        `;
        todos.appendChild(todoItem);
        input.value = ""; // Clear input after adding
    } else {
        alert("Please enter a valid todo."); // Alert user if input is empty
    }
}

function removeTodo(event) {
    if (event.target.classList.contains("delete")) {
        const todoItem = event.target.parentElement;
        todos.removeChild(todoItem);
    }
}

form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent form submission
    addTodo();
});

todos.addEventListener("click", removeTodo);
