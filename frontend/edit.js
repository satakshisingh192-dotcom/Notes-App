const EdittitleInput = document.querySelector('.Edit-title-input');
const EditnoteInput = document.querySelector('.Edit-note-input');
const categoryInp = document.querySelector('.category-input');


const updateButton = document.querySelector('.update-note-btn');
updateButton.addEventListener('click', async (event) => {
  const urlParams = new URLSearchParams(window.location.search);
  const noteId = urlParams.get('id');
  await editNote(noteId);


  // Redirect to the main page after editing

});

async function editNote(id) {
  editTitle = EdittitleInput.value.trim();
  editNote = EditnoteInput.value.trim();
  category = categoryInp.value.trim();
  if (category === '') {
    alert('Please fill in category');
    return;
  }
  if (editTitle === '' || editNote === '') {
    alert('Please fill in both title and note fields.');
    return;
  }
  const updatedNote = {
    title: editTitle,
    description: editNote,
    category: category
  };
  try {
    const response = await fetch(`http://localhost:5000/api/v1/NotesTasks/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(
        updatedNote // Pass the updated note object as the request body

        // Add the fields you want to update here
      )
    });
    if (!response.ok) {
      throw new Error('Failed to update note');
    }
    window.location.href = 'index.html';
    // getNotes(); // Refresh the notes list after updating a note
  }
  catch (err) {
    console.error('Error updating note:', err);
    alert('Error updating note: ' + err.message);
  }
}