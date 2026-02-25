import connectToDatabase from '../../lib/mongodb';
import mongoose from 'mongoose';

// Book Schema
const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn: String,
  publishedDate: Date,
  genre: String,
  description: String,
  createdAt: { type: Date, default: Date.now }
});

const Book = mongoose.models.Book || mongoose.model('Book', BookSchema);

export default async function handler(req, res) {
  await connectToDatabase();

  if (req.method === 'GET') {
    try {
      const books = await Book.find({});
      res.status(200).json(books);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch books' });
    }
  }

  if (req.method === 'POST') {
    try {
      const book = new Book(req.body);
      await book.save();
      res.status(201).json(book);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create book' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const { id } = req.query;
      await Book.findByIdAndDelete(id);
      res.status(200).json({ message: 'Book deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete book' });
    }
  }
}