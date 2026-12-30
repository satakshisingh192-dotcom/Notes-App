

const container = document.querySelector('.notesContainer');
const deleteButtons = document.querySelectorAll('.delete-note-btn');
const searchNoteInput = document.querySelector('.search-note-input');
const searchButton = document.querySelector('.search-note-btn');
let showFav = document.getElementById('showFav');
const allNotes = document.getElementById('showALLNotes');
const categoryInp = document.querySelector('.category-input');
const filterCategory = document.querySelector('.filter-category');
const sortNotes = document.querySelector('#sortNotes');
let showFavs = false;

searchButton.addEventListener('click', searchNotes);



async function getNotes(url = 'http://localhost:5000/api/v1/NotesTasks/') {
  try {


    const response = await //fetch(
      // 'http://localhost:5000/api/v1/NotesTasks/'
      //  );
      fetch(url);


    const data = await response.json();


    console.log(data);

    container.innerHTML = '';
    // Clear the container before adding new notes

    if (data.tasks.length === 0 || !response.ok || !data.tasks) {
      container.innerHTML = `<p class="empty">No Notes Found!</p>`;
      return
    }
    data.tasks.forEach(note => {
      const date = note.createdAt
        ? new Date(note.createdAt).toLocaleDateString()
        : "Date not available";
      const isUpdate = note.updatedAt && note.updatedAt !== note.createdAt;
      const updateHtml = isUpdate
        ? `<p class="update-date">Updated : ${new Date(note.updatedAt).toLocaleDateString()}</p>`
        : "";
      const noteElement = document.createElement('div');
      noteElement.classList.add('note');
      noteElement.innerHTML = `
     
         <h3 class="title">${note.title}</h3>
         <span class="category-label">${note.category || "Personal"}</span>
      
        
        <p class="note-date">Created:${date}</p>
        ${updateHtml}

        <p class="desc">${note.description}</p>
        
        <button class="delete-note-btn" data-id="${note._id}">Delete</button>
        <button class="edit-note-btn" data-id="${note._id}">Edit</button>
        
      <button class="favourite-btn" data-id = "${note._id}">${note.isFavourite ? "\u2605" : "\u2606"
        } </button>
      `;
      const deleteButton = noteElement.querySelector('.delete-note-btn');
      deleteButton.addEventListener('click', async (event) => {
        const noteId = event.target.dataset.id;
        await DeleteNote(noteId);
      });
      const editButton = noteElement.querySelector('.edit-note-btn');
      editButton.addEventListener('click', async (event) => {
        const noteId = event.target.dataset.id;
        window.location.href = `Edit.html?id=${noteId}`;
      });
      const favouriteBtn = noteElement.querySelector('.favourite-btn');
      favouriteBtn.addEventListener('click', async (event) => {
        const noteId = event.target.dataset.id;
        await toggleFav(noteId);
      });


      container.appendChild(noteElement);
    });

  } catch (error) {
    console.log('Error:', error);
  }
}
getNotes();

async function DeleteNote(id) {
  try {

    const response = await fetch(`http://localhost:5000/api/v1/NotesTasks/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) {
      throw new Error('Failed to delete note');
    }
    getNotes(); // Refresh the notes list after deleting a note
  }
  catch (err) {
    console.error('Error deleting note:', err);
    alert('Error deleting note: ' + err.message);
  }
};

async function searchNotes() {
  try {
    const keyword = searchNoteInput.value.trim();
    if (!keyword) {
      await getNotes(); // If search input is empty, fetch all notes
      return;
    }
    const response = await fetch(`http://localhost:5000/api/v1/NotesTasks/search?keyword=${encodeURIComponent(keyword)}`, {
      method: 'GET',
    });
    const data = await response.json();
    console.log(data);
    container.innerHTML = '';

    if (data.tasks.length === 0) {
      container.innerHTML = `<p class="empty">No Notes Found!</p>`;
      return
    }

    data.tasks.forEach(note => {
      const date = note.createdAt
        ? new Date(note.createdAt).toLocaleDateString()
        : "Date not available";
      const noteElement = document.createElement('div');
      noteElement.classList.add('note');
      noteElement.innerHTML = `
        <h3>${note.title}</h3>
         <p class="note-date">Created:${date}</p>
        <p>${note.description}</p>
         <span class="category-label">${note.category || "Personal"}</span>
        <button class="delete-note-btn" data-id="${note._id}">Delete</button>
        <button class="edit-note-btn" data-id="${note._id}">Edit</button>
         <button class="favourite-btn" data-id = "${note._id}">${note.isFavourite ? "\u2605" : "\u2606"
        } </button>
      `;
      const deleteButton = noteElement.querySelector('.delete-note-btn');
      deleteButton.addEventListener('click', async (event) => {
        const noteId = event.target.dataset.id;
        await DeleteNote(noteId);
      });
      const editButton = noteElement.querySelector('.edit-note-btn');
      editButton.addEventListener('click', async (event) => {
        const noteId = event.target.dataset.id;
        window.location.href = `Edit.html?id=${noteId}`;
      });
      const favouriteBtn = noteElement.querySelector('.favourite-btn');
      favouriteBtn.addEventListener('click', async (event) => {
        const noteId = event.target.dataset.id;
        await toggleFav(noteId);
      });
      container.appendChild(noteElement);
    });
  }
  catch (error) {
    console.error('Error searching notes:', error);
    alert('Error searching notes: ' + error.message);
  }
}
searchNoteInput.addEventListener('input', searchNotes);

async function toggleFav(id) {
  try {
    const response = await fetch(`http://localhost:5000/api/v1/NotesTasks/favourite/${id}`, {
      method: 'PATCH'
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message)
    }
    getNotes();
  } catch (err) {
    console.log(error.message);
  }
}

/*async function getFavouriteNotes() {
  try {
    const response = await fetch('http://localhost:5000/api/v1/NotesTasks/favourite', {
      method: "GET"
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message);
    }
    getNotes(data.tasks);
  } catch (err) {
    console.log(err);
  }
}*/

function applyFilter() {
  const category = filterCategory.value;
  const order = sortNotes.value;
  const params = new URLSearchParams();
  if (category) {
    params.append('category', category);
  }
  if (showFavs) {
    params.append('isFavourite', 'true');
  }
  if (order) {
    params.append('order', order);
  }
  getNotes(`http://localhost:5000/api/v1/NotesTasks/filter?${params.toString()}`);
}

showFav.addEventListener('click', () => {
  showFavs = true;
  //getNotes('http://localhost:5000/api/v1/NotesTasks/favourite');
  applyFilter();
})
allNotes.addEventListener('click', () => {
  showFavs = false;
  filterCategory.value = "";

  applyFilter();
  //getNotes();
})
filterCategory.addEventListener('change', () => {
  /*
  const category = filterCategory.value;
  if (category === "") {
    getNotes();

  } else {
    getNotes(`http://localhost:5000/api/v1/NotesTasks/category?category=${category}`);
  }
    */
  applyFilter();
});

sortNotes.addEventListener('change', () => {
  /*const order = sortNotes.value;
  if (order === "") {
    getNotes();
  } else {
    getNotes(`http://localhost:5000/api/v1/NotesTasks/sort?order=${order}`)
  }*/

  applyFilter();
});






