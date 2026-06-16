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
  displayTodo(todos);
  storeTodo(todos);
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
              <input class="completed" type="checkbox" name="" id="" defaultChecked={${todo.isCompleted}} />

              <li>${todo.title}</li>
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
displayTodo();

// edit todo
const editTodo = (todo, el) => {
  const edit = prompt("Edit the todo", todo.title);
  const todos = loadTodos();
  const updateTodo = todos.find((td) => td.id === todo.id);

  if (updateTodo) {
    updateTodo.title = edit;
    storeTodo(todos);
    displayTodo(todos);
  }
};

// delete todo
const deleteTodo = (todo, el) => {
  const todos = loadTodos();
  const deleteTodo = todos.filter((td) => td.id !== todo.id);
  storeTodo(deleteTodo);
  el.remove();
};

// toggle completed
const completedTodo = (todo, el) => {
  const todos = loadTodos();
  const findTodo = todos.find((td) => td.id === todo.id);

  if (findTodo) {
    findTodo.isCompleted = !findTodo.isCompleted;
    storeTodo(todos);
    console.log(todos);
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
