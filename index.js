// This code makes a to-do list app work. It's like instructions for the computer.

// First, find important parts of the webpage:
const form = document.querySelector('form');  // The form where you add new to-dos.
const textarea = form.querySelector('textarea');  // The box where you type your to-do.
const addBtn = document.getElementById('addBtn');  // The button to add the to-do.
const todoContainer = document.querySelector('.todoContainer');  // The area that holds all to-dos.

// Listen for when the form is submitted (like clicking the add button):
form.addEventListener('submit', (e) => {
  e.preventDefault();  // Stop the page from refreshing.
  const text = textarea.value.trim();  // Get what you typed, remove extra spaces.
  if (!text) return;  // If nothing was typed, do nothing.
  addTodo(text);  // Add the new to-do.
  textarea.value = '';  // Clear the typing box.
});

// Function to add a new to-do:
function addTodo(text) {
  const todo = document.createElement('div');  // Make a new box for the to-do.
  todo.classList.add('todo');  // Give it a style name.
  todo.innerHTML = `
    <p>${text}</p>  <!-- The text of the to-do. -->
    <div class="btnContainer">
      <button class="iconBtn editBtn">
        <i class="fa-solid fa-pen-to-square"></i>  <!-- Edit button icon. -->
      </button>
      <button class="iconBtn deleteBtn">
        <i class="fa-solid fa-delete-left"></i>  <!-- Delete button icon. -->
      </button>
    </div>
  `;
  todoContainer.appendChild(todo);  // Put the new to-do in the list.
}

// Listen for clicks in the to-do list area:
todoContainer.addEventListener('click', (e) => {
  const target = e.target.closest('button');  // Find the button that was clicked.
  if (!target) return;  // If no button, do nothing.

  const todo = target.closest('.todo');  // Find the to-do box.

  if (target.classList.contains('deleteBtn')) {
    todo.remove();  // Delete the to-do.
  } else if (target.classList.contains('editBtn')) {
    const p = todo.querySelector('p');  // Get the text part.
    const editTextarea = document.createElement('textarea');  // Make a new typing box.
    editTextarea.value = p.textContent;  // Put the old text in it.
    todo.replaceChild(editTextarea, p);  // Swap text with typing box.

    const saveBtn = document.createElement('button');  // Make a save button.
    saveBtn.textContent = 'Save';
    saveBtn.classList.add('saveBtn');
    todo.querySelector('.btnContainer').appendChild(saveBtn);  // Add it.

    saveBtn.addEventListener('click', () => {  // When save is clicked:
      const newP = document.createElement('p');  // Make new text part.
      newP.textContent = editTextarea.value.trim();  // Get new text, remove spaces.
      todo.replaceChild(newP, editTextarea);  // Swap back.
      saveBtn.remove();  // Remove save button.
    }, { once: true });  // Listen only once.
  }
});