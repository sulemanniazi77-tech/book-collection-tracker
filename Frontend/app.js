const API_URL = 'http://localhost:6001/books';
const bookForm = document.getElementById('book-form');
const booksContainer = document.getElementById('books-container');

// Load books when page loads
document.addEventListener('DOMContentLoaded', loadBooks);

// Form submit handler
bookForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const bookData = {
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        genre: document.getElementById('genre').value,
        rating: parseInt(document.getElementById('rating').value) || 0
    };

    try {
        await addBook(bookData);
        bookForm.reset();
        await loadBooks(); // Reload books after adding
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to add book. Check console for details.');
    }
});

// Load all books
async function loadBooks() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Network response was not ok');
        
        const books = await response.json();
        displayBooks(books);
    } catch (error) {
        console.error('Error loading books:', error);
        booksContainer.innerHTML = '<p style="color: red;">Error loading books. Make sure backend is running on port 6000.</p>';
    }
}

// Add new book
async function addBook(book) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(book)
    });
    
    if (!response.ok) throw new Error('Failed to add book');
    return await response.json();
}

// Display books
function displayBooks(books) {
    booksContainer.innerHTML = '';
    
    if (books.length === 0) {
        booksContainer.innerHTML = '<p>No books in your collection yet. Add some books above!</p>';
        return;
    }
    
    books.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Genre:</strong> ${book.genre || 'Not specified'}</p>
            <p><strong>Rating:</strong> ${'⭐'.repeat(book.rating)}</p>
        `;
        booksContainer.appendChild(bookCard);
    });
}

// Initial load
loadBooks();