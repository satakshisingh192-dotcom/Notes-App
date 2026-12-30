const titleInput = document.querySelector('.title-input');
const noteInput = document.querySelector('.note-input');
const addButton = document.querySelector('.add-note-btn');
const categoryInp = document.querySelector('.category-input');
addButton.addEventListener('click', addNote);

async function addNote() {
  const title = titleInput.value.trim();
  const note = noteInput.value.trim();
  const category = categoryInp.value.trim();
  if (title === '' || note === '') {
    alert('Please fill in both title and note fields.');
    return;
  }
  const noteObj = {
    title: title,
    description: note,
    category: category

  };
  try {
    const response = await fetch('http://localhost:5000/api/v1/NotesTasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(noteObj)
    })
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to add note');
    }
    console.log('note saved successfully', data);
    alert('Note added successfully');
    titleInput.value = '';
    noteInput.value = '';
    // getNotes(); // Refresh the notes list after adding a new note
    window.location.href = 'index.html';
  }

  catch (error) {
    console.error('Error adding note:', error);
    alert('Error adding note: ' + error.message);
  }
}