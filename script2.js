let todos = [];

const todoInput = document.getElementById("todoInput");
const addTask = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

function addTodo() {
    const text = todoInput.value.trim();

    if (text === "") {
        alert("Enter some value");
        return;
    }

    todos.push(text);
    todoInput.value = "";
    renderTodo();
}

function createList(item, index) {
    const li = document.createElement("li");
    li.innerText = item;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", () => {
        todos.splice(index, 1);
        renderTodo();
    });

    li.appendChild(deleteBtn);

    return li;
}

function renderTodo() {
    todoList.innerHTML = "";

    todos.forEach((item, index) => {
        const li = createList(item, index);
        todoList.appendChild(li);
    });
}

addTask.addEventListener("click", addTodo);