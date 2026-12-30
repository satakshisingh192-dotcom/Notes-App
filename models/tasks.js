const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide title'],
  },
  description: {
    type: String,
    required: [true, 'Please provide description'],
  },
  isFavourite: {
    type: Boolean,
    default: false,
  },
  category: {
    type: String,
    default: 'Personal'
  },


}, { timestamps: true });
module.exports = mongoose.model('Tasks', taskSchema);