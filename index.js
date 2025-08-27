// This code implements a to-do list app that allows users to add, edit, and delete tasks dynamically.

// Select key elements from the DOM:
const form = document.querySelector('form'); // The form for adding new to-dos.
const textarea = form.querySelector('textarea'); // The input box for typing to-do text.
const todoContainer = document.querySelector('.todoContainer'); // The container for displaying to-do items.

// Load and save helpers for persisting todos in localStorage
function loadTodos() {
  let storedTodos = [];
  try {
    storedTodos = JSON.parse(localStorage.getItem('todos')) || [];
  } catch {
    storedTodos = [];
  }
  storedTodos.forEach((text) => addTodo(text, false));
}

function saveTodos() {
  const todos = Array.from(document.querySelectorAll('.todo p')).map((p) => p.textContent);
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Event listener for form submission:
form.addEventListener('submit', handleFormSubmit);

// Handles form submission to add a new to-do:
function handleFormSubmit(event) {
  event.preventDefault(); // Prevent page refresh.
  const text = textarea.value.trim(); // Get and trim the input text.
  if (!text) return; // Do nothing if the input is empty.
  addTodo(text); // Add the new to-do item.
  textarea.value = ''; // Clear the input box.
}

// Creates a button element with specified class and icon:
function createButton(className, iconHTML) {
  const button = document.createElement('button');
  button.classList.add('iconBtn', className);
  button.innerHTML = iconHTML;
  return button;
}

// Adds a new to-do item to the container:
function addTodo(text, shouldSave = true) {
  const todo = document.createElement('div');
  todo.classList.add('todo'); // Add styling class.

  const todoText = document.createElement('p'); // Create the text element.
  todoText.textContent = text;

  const btnContainer = createButtonContainer(); // Create the button container.
  todo.append(todoText, btnContainer); // Add text and buttons to the to-do item.
  todoContainer.appendChild(todo); // Add the to-do item to the container.

  if (shouldSave) saveTodos();
}

// Creates the button container with edit and delete buttons:
function createButtonContainer() {
  const btnContainer = document.createElement('div');
  btnContainer.classList.add('btnContainer');

  const editBtn = createButton('editBtn', '<i class="fa-solid fa-pen-to-square"></i>');
  const deleteBtn = createButton('deleteBtn', '<i class="fa-solid fa-delete-left"></i>');

  btnContainer.append(editBtn, deleteBtn);
  return btnContainer;
}

// Event listener for clicks in the to-do container:
todoContainer.addEventListener('click', handleTodoClick);

// Handles clicks on to-do items (edit or delete):
function handleTodoClick(event) {
  const button = event.target.closest('button'); // Find the clicked button.
  if (!button) return; // Do nothing if no button was clicked.

  const todo = button.closest('.todo'); // Find the parent to-do item.
  if (button.classList.contains('deleteBtn')) {
    deleteTodo(todo); // Handle delete action.
  } else if (button.classList.contains('editBtn')) {
    editTodo(todo); // Handle edit action.
  }
}

// Deletes a to-do item:
function deleteTodo(todo) {
  todo.remove(); // Remove the to-do item from the DOM.
  saveTodos();
}

// Edits a to-do item:
function editTodo(todo) {
  const todoText = todo.querySelector('p'); // Get the text element.
  const editTextarea = document.createElement('textarea'); // Create a textarea for editing.
  editTextarea.value = todoText.textContent; // Pre-fill the textarea with the current text.
  todo.replaceChild(editTextarea, todoText); // Replace the text element with the textarea.

  const saveBtn = createSaveButton(); // Create a save button.
  todo.querySelector('.btnContainer').appendChild(saveBtn); // Add the save button.

  saveBtn.addEventListener('click', () => saveTodo(todo, editTextarea, saveBtn), { once: true });
}

// Creates a save button:
function createSaveButton() {
  const saveBtn = document.createElement('button');
  saveBtn.textContent = 'Save';
  saveBtn.classList.add('saveBtn');
  return saveBtn;
}

// Saves the edited to-do item:
function saveTodo(todo, editTextarea, saveBtn) {
  const newText = editTextarea.value.trim(); // Get and trim the new text.
  if (!newText) return; // Do nothing if the new text is empty.

  const newTodoText = document.createElement('p'); // Create a new text element.
  newTodoText.textContent = newText; // Set the new text.
  todo.replaceChild(newTodoText, editTextarea); // Replace the textarea with the new text element.
  saveBtn.remove(); // Remove the save button.
  saveTodos();
}

// Initialize stored todos on load
loadTodos();
