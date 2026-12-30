const express = require('express');
const app = express();
require('dotenv').config();
const connectDB = require('./db/connect');
const cors = require('cors');
app.use(cors({
  origin: 'http://127.0.0.1:5500',
  methods: ['GET', 'POST', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

const tasksRouter = require('./routes/tasks');
const port = process.env.PORT || 5000;
app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.use('/api/v1/NotesTasks', tasksRouter);
const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);

    app.listen(port, console.log(`Server is running on port ${port}`));
  } catch (err) {
    console.error('Error starting the server:', err);
  }
}
start();