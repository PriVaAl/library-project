const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

const getAll = async (req, res) => {
  // #swagger.tags=['Authors']
  try {
    const result = await mongodb.getDatabase().collection('authors').find();
    result.toArray().then((authors) => {
      res.setHeader('Content-Type', 'application/json');
      res.status(200).json(authors);
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getSingle = async (req, res) => {
  // #swagger.tags=['Authors']
  try {
    const authorId = new ObjectId(req.params.id);
    const result = await mongodb.getDatabase().collection('authors').find({ _id: authorId });
    result.toArray().then((authors) => {
      if (!authors[0]) {
        return res.status(404).json({ error: 'Author not found' });
      }
      res.setHeader('Content-Type', 'application/json');
      res.status(200).json(authors[0]);
    });
  } catch (err) {
    res.status(400).json({ error: 'Invalid ID format' });
  }
};

const createAuthor = async (req, res) => {
  // #swagger.tags=['Authors']
  try {
    const author = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      nationality: req.body.nationality,
      birthDate: req.body.birthDate,
      biography: req.body.biography
    };

    // Validation
    if (!author.firstName || !author.lastName || !author.nationality ||
        !author.birthDate || !author.biography) {
      return res.status(400).json({ error: 'All fields are required: firstName, lastName, nationality, birthDate, biography' });
    }

    const result = await mongodb.getDatabase().collection('authors').insertOne(author);

    if (result.acknowledged) {
      res.status(201).json({ id: result.insertedId });
    } else {
      res.status(500).json({ error: 'Error creating author' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateAuthor = async (req, res) => {
  // #swagger.tags=['Authors']
  try {
    const authorId = new ObjectId(req.params.id);
    const author = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      nationality: req.body.nationality,
      birthDate: req.body.birthDate,
      biography: req.body.biography
    };

    // Validation
    if (!author.firstName || !author.lastName || !author.nationality ||
        !author.birthDate || !author.biography) {
      return res.status(400).json({ error: 'All fields are required: firstName, lastName, nationality, birthDate, biography' });
    }

    const result = await mongodb.getDatabase().collection('authors').replaceOne({ _id: authorId }, author);

    if (result.modifiedCount > 0) {
      res.status(204).send();
    } else {
      res.status(500).json({ error: 'Error updating author' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteAuthor = async (req, res) => {
  // #swagger.tags=['Authors']
  try {
    const authorId = new ObjectId(req.params.id);
    const result = await mongodb.getDatabase().collection('authors').deleteOne({ _id: authorId });

    if (result.deletedCount > 0) {
      res.status(204).send();
    } else {
      res.status(500).json({ error: 'Error deleting author' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getSingle, createAuthor, updateAuthor, deleteAuthor };