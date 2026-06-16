const inputEl = document.querySelector(".inputEl");
const submitBtn = document.querySelector(".submitBtn");
const todosEl = document.querySelector(".todos");

// functions
let todos = [];
const addTodo = (e) => {
  e.preventDefault();
  const todoValue = inputEl.value;
  const todo = {
    id: Date.now(),
    title: todoValue,
    isCompleted: false,
  };
  todos.push(todo);
  storeTodo(todos);
  displayTodo(todos);
};
// display todo

const displayTodo = (todos) => {
  todosEl.innerHTML = "";

  !todos || todos.length === 0
    ? (todosEl.innerHTML = `<p> no todos found yet! </p>`)
    : todos?.map((todo) => {
        const todoEl = document.createElement("div");
        todoEl.classList.add("todo");
        todoEl.innerHTML = `
                 <div class="todoInfo">
              <input class="completed" type="checkbox" name="" id="" ${todo.isCompleted ? "checked" : ""} />

              <li style="${todo.isCompleted ? "text-decoration: line-through" : ""}">${todo.title}</li>
            </div>
            <div class="btns">
              <button class="editBtn">Edit</button>
              <button class="deleteBtn">Delete</button>
            </div>
        `;
        const editBtnEl = todoEl.querySelector(".editBtn");
        editBtnEl.addEventListener("click", () => {
          editTodo(todo, todoEl);
        });
        const deletBtnEl = todoEl.querySelector(".deleteBtn");
        deletBtnEl.addEventListener("click", () => {
          deleteTodo(todo, todoEl);
        });
        const completeBtnEl = todoEl.querySelector(".completed");
        completeBtnEl.addEventListener("change", (e) => {
          completedTodo(todo, todoEl);
        });
        todosEl.appendChild(todoEl);
      });
};

// edit todo
const editTodo = (todo, el) => {
  const storedTodos = loadTodos();
  const edit = prompt("Edit the todo", todo.title);
  if (!edit) return;
  const updateTodo = storedTodos.find((td) => td.id === todo.id);
  if (updateTodo) {
    updateTodo.title = edit;
    storeTodo(todos);
    displayTodo(storedTodos);
    todos = storedTodos;
  }
};

// delete todo
const deleteTodo = (todo, el) => {
  const storedTodos = loadTodos();
  const remainTodos = storedTodos.filter((td) => td.id !== todo.id);
  todos = remainTodos;
  console.log("remain todos", remainTodos);
  console.log("current todos", todos);
  storeTodo(remainTodos);
  displayTodo(remainTodos);
  el.remove();
};

// toggle completed
const completedTodo = (todo, el) => {
  const getTodos = loadTodos();
  const findTodo = getTodos.find((td) => td.id === todo.id);

  if (findTodo) {
    findTodo.isCompleted = !findTodo.isCompleted;
    storeTodo(getTodos);
    displayTodo(getTodos);
    todos = getTodos;
    console.log("completed", todos);
  }
};

// store todo
const storeTodo = (todos) => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

// load todo
const loadTodos = () => {
  const todos = localStorage.getItem("todos");

  return JSON.parse(todos);
};

// events
submitBtn.addEventListener("click", addTodo);
window.addEventListener("DOMContentLoaded", () => {
  const getTodos = loadTodos();
  todos = getTodos || [];
  displayTodo(todos);
});
