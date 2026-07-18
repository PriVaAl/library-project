const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

const getAll = async (req, res) => {
  // #swagger.tags=['Books']
  try {
    const result = await mongodb.getDatabase().collection('books').find();
    result.toArray().then((books) => {
      res.setHeader('Content-Type', 'application/json');
      res.status(200).json(books);
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getSingle = async (req, res) => {
  // #swagger.tags=['Books']
  try {
    const bookId = new ObjectId(req.params.id);
    const result = await mongodb.getDatabase().collection('books').find({ _id: bookId });
    result.toArray().then((books) => {
      if (!books[0]) {
        return res.status(404).json({ error: 'Book not found' });
      }
      res.setHeader('Content-Type', 'application/json');
      res.status(200).json(books[0]);
    });
  } catch (err) {
    res.status(400).json({ error: 'Invalid ID format' });
  }
};

const createBook = async (req, res) => {
  // #swagger.tags=['Books']
  try {
    const book = {
      title: req.body.title,
      author: req.body.author,
      genre: req.body.genre,
      publishedYear: req.body.publishedYear,
      isbn: req.body.isbn,
      availableCopies: req.body.availableCopies,
      totalCopies: req.body.totalCopies,
      description: req.body.description
    };

    // Validation
    if (!book.title || !book.author || !book.genre || !book.publishedYear ||
        !book.isbn || !book.availableCopies || !book.totalCopies || !book.description) {
      return res.status(400).json({ error: 'All fields are required: title, author, genre, publishedYear, isbn, availableCopies, totalCopies, description' });
    }

    const result = await mongodb.getDatabase().collection('books').insertOne(book);

    if (result.acknowledged) {
      res.status(201).json({ id: result.insertedId });
    } else {
      res.status(500).json({ error: 'Error creating book' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateBook = async (req, res) => {
  // #swagger.tags=['Books']
  try {
    const bookId = new ObjectId(req.params.id);
    const book = {
      title: req.body.title,
      author: req.body.author,
      genre: req.body.genre,
      publishedYear: req.body.publishedYear,
      isbn: req.body.isbn,
      availableCopies: req.body.availableCopies,
      totalCopies: req.body.totalCopies,
      description: req.body.description
    };

    // Validation
    if (!book.title || !book.author || !book.genre || !book.publishedYear ||
        !book.isbn || !book.availableCopies || !book.totalCopies || !book.description) {
      return res.status(400).json({ error: 'All fields are required: title, author, genre, publishedYear, isbn, availableCopies, totalCopies, description' });
    }

    const result = await mongodb.getDatabase().collection('books').replaceOne({ _id: bookId }, book);

    if (result.modifiedCount > 0) {
      res.status(204).send();
    } else {
      res.status(500).json({ error: 'Error updating book' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteBook = async (req, res) => {
  // #swagger.tags=['Books']
  try {
    const bookId = new ObjectId(req.params.id);
    const result = await mongodb.getDatabase().collection('books').deleteOne({ _id: bookId });

    if (result.deletedCount > 0) {
      res.status(204).send();
    } else {
      res.status(500).json({ error: 'Error deleting book' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getSingle, createBook, updateBook, deleteBook };