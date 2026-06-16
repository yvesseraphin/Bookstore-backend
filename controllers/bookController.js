const Book = require('../models/Book');

// @desc    Get all books
// @route   GET /api/books
// @access  Public
exports.getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find();
    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single book by ID
// @route   GET /api/books/:id
// @access  Public
exports.getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Book not found'
      });
    }
    res.status(200).json({
      success: true,
      data: book
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new book
// @route   POST /api/books
// @access  Public
exports.createBook = async (req, res, next) => {
  try {
    const { title, author, price } = req.body;
    const book = await Book.create({ title, author, price });
    res.status(201).json({
      success: true,
      data: book
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update book by ID
// @route   PUT /api/books/:id
// @access  Public
exports.updateBook = async (req, res, next) => {
  try {
    const { title, author, price } = req.body;
    
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, price },
      { returnDocument: 'after', runValidators: true }
    );

    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Book not found'
      });
    }

    res.status(200).json({
      success: true,
      data: book
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete book by ID
// @route   DELETE /api/books/:id
// @access  Public
exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Book not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: {}
    });
  } catch (err) {
    next(err);
  }
};
