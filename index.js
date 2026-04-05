const express = require('express');
const app = express();
const booksRoutes = require('./books.route.js');

// Middleware agar Express bisa membaca JSON dari Postman
app.use(express.json());

// Sambungkan jalurnya ke /api/books
app.use('/api/books', booksRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});