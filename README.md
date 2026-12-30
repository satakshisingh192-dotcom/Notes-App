# Notes App

A full-stack Notes Application that allows users to create, manage, organize, and search their personal notes.

## Features

- Create new notes
- View all notes
- Edit existing notes
- Delete notes
- Search notes by title or content
- Organize notes using categories
- Mark notes as favourites
- Filter notes by category and favourites
- Sort notes by newest and oldest
- Display note creation and update dates
- Responsive user interface

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
Notes-App/
├── backend/
│   ├── controller/
│   ├── db/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── package.json
│
├── frontend/
│   ├── index.html
│   ├── addNote.html
│   ├── Edit.html
│   ├── script.js
│   ├── addNote.js
│   ├── edit.js
│   └── styles/
│
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/satakshisingh192-dotcom/Notes-App.git
```

2. Navigate to the backend folder:

```bash
cd Notes-App/backend
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure your MongoDB connection string and required environment variables.

5. Start the backend server:

```bash
node app.js
```

6. Open the frontend `index.html` file using Live Server.

## Database

This application uses MongoDB to store notes and manage note-related information.

## Future Improvements

- User authentication
- Improved responsive design
- Additional note organization features

## Author

Satakshi Singh

---

**If you find this project useful, feel free to explore the repository!**