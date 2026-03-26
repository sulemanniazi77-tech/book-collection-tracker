const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 6001; // Different port than CRUD project
app.use(cors({
  origin: "*"  // ← ADD THIS
}));
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'books.json');

// GET all books
app.get('/books', (req, res) => {
  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Error reading books');
    const books = JSON.parse(data || '[]');
    res.json(books);
  });
});

// POST new book
app.post('/books', (req, res) => {
  const newBook = req.body;
  newBook.id = Date.now().toString();
  
  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Error reading books');
    
    const books = JSON.parse(data || '[]');
    books.push(newBook);
    
    fs.writeFile(DATA_FILE, JSON.stringify(books, null, 2), (err) => {
      if (err) return res.status(500).send('Error saving book');
      res.json(newBook);
    });
  });
});

// PUT update book
app.put('/books/:id', (req, res) => {
  const bookId = req.params.id;
  const updatedBook = req.body;
  
  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Error reading books');
    
    const books = JSON.parse(data || '[]');
    const bookIndex = books.findIndex(book => book.id === bookId);
    
    if (bookIndex === -1) return res.status(404).send('Book not found');
    
    books[bookIndex] = { ...books[bookIndex], ...updatedBook };
    
    fs.writeFile(DATA_FILE, JSON.stringify(books, null, 2), (err) => {
      if (err) return res.status(500).send('Error updating book');
      res.json(books[bookIndex]);
    });
  });
});

// DELETE book
app.delete('/books/:id', (req, res) => {
  const bookId = req.params.id;
  
  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Error reading books');
    
    const books = JSON.parse(data || '[]');
    const filteredBooks = books.filter(book => book.id !== bookId);
    
    if (books.length === filteredBooks.length) {
      return res.status(404).send('Book not found');
    }
    
    fs.writeFile(DATA_FILE, JSON.stringify(filteredBooks, null, 2), (err) => {
      if (err) return res.status(500).send('Error deleting book');
      res.json({ message: 'Book deleted successfully' });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Book Collection Server running on http://localhost:${PORT}`);
});