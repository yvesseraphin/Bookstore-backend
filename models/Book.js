const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a book title'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Please add an author name'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Please add a price']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', BookSchema);
