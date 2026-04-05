const express = require('express');
const router = express.Router();
const { Pool } = require('pg');
require('dotenv').config();

// Koneksi ke PostgreSQL
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// 1. POST (Menambahkan Buku Baru)
router.post('/', async (req, res) => {
  // Pakai default value kalau field tidak diisi
  const body = req.body || {};
  const title = body.title || 'Untitled Book';
  const author_id = body.author_id || 1;
  const category_id = body.category_id || 1;
  const price = body.price || 0;
  const stock = body.stock || 0;

  try {
    const result = await pool.query(
      'INSERT INTO books (title, author_id, category_id, price, stock) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, author_id, category_id, price, stock]
    );
    res.status(201).json({
      message: "Buku berhasil ditambahkan!",
      data: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. GET ALL (Melihat Semua Buku)
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM books');
    res.status(200).json({
      message: "Berhasil mengambil semua data buku",
      data: result.rows
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. GET BY ID (Melihat Detail 1 Buku)
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Buku tidak ditemukan!" });
    }

    res.status(200).json({
      message: "Berhasil mengambil data buku",
      data: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. PUT (Mengupdate Data Buku)
router.put('/:id', async (req, res) => {
  const id = parseInt(req.params.id);

  // Validasi ID harus angka
  if (isNaN(id)) {
    return res.status(400).json({ message: "ID harus berupa angka!" });
  }

  try {
    // Cek dulu apakah buku dengan ID ini ada
    const existing = await pool.query('SELECT * FROM books WHERE id = $1', [id]);

    if (existing.rows.length === 0) {
      return res.status(404).json({ 
        message: `Buku dengan ID ${id} tidak ditemukan!`,
        hint: "Coba GET /api/books dulu untuk lihat daftar buku yang tersedia."
      });
    }

    // Pakai nilai lama sebagai default kalau field tidak diisi
    const oldData = existing.rows[0];
    const body = req.body || {};
    const title = body.title || oldData.title;
    const author_id = body.author_id || oldData.author_id;
    const category_id = body.category_id || oldData.category_id;
    const price = body.price !== undefined ? body.price : oldData.price;
    const stock = body.stock !== undefined ? body.stock : oldData.stock;

    const result = await pool.query(
      'UPDATE books SET title = $1, author_id = $2, category_id = $3, price = $4, stock = $5 WHERE id = $6 RETURNING *',
      [title, author_id, category_id, price, stock, id]
    );

    res.status(200).json({
      message: "Buku berhasil diperbarui!",
      data: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. DELETE (Menghapus Buku)
router.delete('/:id', async (req, res) => {
  const id = parseInt(req.params.id);

  // Validasi ID harus angka
  if (isNaN(id)) {
    return res.status(400).json({ message: "ID harus berupa angka!" });
  }

  try {
    const result = await pool.query('DELETE FROM books WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ 
        message: `Buku dengan ID ${id} tidak ditemukan!`,
        hint: "Coba GET /api/books dulu untuk lihat daftar buku yang tersedia."
      });
    }

    res.status(200).json({
      message: "Buku berhasil dihapus dari database!",
      deleted: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;