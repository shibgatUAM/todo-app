const todoForm = document.querySelector('form');
const todoInput = document.getElementById('todo-input');
const todoListUl = document.getElementById('todo-list');

let allTodos = getTodos();
// console.log(allTodos);
updateTodoList();

todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  addTodo();
});

function addTodo() {
  const todoText = todoInput.value.trim();

  if (todoText.length > 0) {
    const newTodo = {
      id: crypto.randomUUID(),
      text: todoText,
      completed: false,
    };

    allTodos.push(newTodo);
    updateTodoList();
    saveTodos();
    todoInput.value = '';
  } else {
    alert('You cannot blank this field.');
  }
}

function updateTodoList() {
  todoListUl.innerHTML = '';

  allTodos.forEach((todo) => {
    const todoItem = createTodoItem(todo);
    todoListUl.append(todoItem);
  });
}

function createTodoItem(todo) {
  const todoLI = document.createElement('li');
  todoLI.className = 'todo';

  todoLI.innerHTML = `
        <input type="checkbox" id="${todo.id}" />
        <label for="${todo.id}" class="custom-checkbox">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="transparent"
            >
              <path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" />
            </svg>
        </label>
        <label for="${todo.id}" class="todo-text">
            ${todo.text}
        </label>
        <button class="delete-button">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#4a4d57"
            >
              <path
                d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
              />
            </svg>
        </button>
        `;

  const deleteButton = todoLI.querySelector('.delete-button');
  deleteButton.addEventListener('click', () => {
    deleteTodoItem(todo.id);
  });

  const checkbox = todoLI.querySelector('input');
  checkbox.addEventListener('change', () => {
    const found = allTodos.find((t) => t.id === todo.id);
    if (found) {
      found.completed = checkbox.checked;
      saveTodos();
    }
  });
  checkbox.checked = todo.completed;

  return todoLI;
}

function deleteTodoItem(id) {
  allTodos = allTodos.filter((todo) => todo.id !== id);
  saveTodos();
  updateTodoList();
}

function saveTodos() {
  const todosJson = JSON.stringify(allTodos);
  localStorage.setItem('todos', todosJson);
}

function getTodos() {
  const todos = localStorage.getItem('todos') || '[]';
  return JSON.parse(todos);
}
