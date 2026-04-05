# Bookholic — Platform Pemesanan Buku Online

![NodeJS](https://img.shields.io/badge/Node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white) ![ExpressJS](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)

**Bookholic** adalah platform berbasis *website* yang dirancang khusus untuk memfasilitasi para pecinta buku dalam melakukan pencarian dan pembelian buku secara mudah, cepat, dan efisien. Project ini merupakan tugas pembuatan REST API untuk mengelola data buku menggunakan ExpressJS dan database PostgreSQL.

---

## Fitur Utama
- **Create (POST):** Menambahkan data buku baru ke database.
- **Read (GET):** Mengambil semua data buku atau detail buku spesifik berdasarkan ID.
- **Update (PUT):** Memperbarui data informasi buku yang sudah ada.
- **Delete (DELETE):** Menghapus data buku dari database.

---

## Teknologi yang Digunakan
- **Node.js** (Runtime environment)
- **Express.js** (Framework backend)
- **PostgreSQL** (Database relational)
- **Postman** (Alat pengujian API)

---

## Cara Menjalankan Project

Ikuti langkah-langkah di bawah ini untuk menjalankan project di komputer lokal kamu:

### 1. Clone atau Download Repository
Jika menggunakan Git, ketik perintah ini di terminal:
```bash
git clone <https://github.com/kekeiramune/CAMP-Celerates-Task-5-Part-2-RestAPI-Bookholic>
```

### 2. Install Library Pendukung

Masuk ke folder project, lalu install semua package yang dibutuhkan yang tercatat di package.json:
```bash
npm install
```

### 3. Konfigurasi Database (Environment Variables)

Buat file baru bernama .env di folder utama project (sejajar dengan index.js) dan isi dengan konfigurasi database PostgreSQL kamu:
```bash
DB_USER=postgres
DB_HOST=localhost
DB_NAME=nama_database_kamu
DB_PASSWORD=password_postgres_kamu
DB_PORT=5432
```

### 4. Jalankan Server

Untuk menyalakan server Express, jalankan perintah:
```bash
npm start
```
Jika berhasil, terminal akan memunculkan pesan: Server is running on port 3000.

## Daftar Endpoint API (Untuk Dites di Postman)

| Method | Endpoint | Keterangan |
| :--- | :--- | :--- |
| **GET** | `/` | Cek status server aktif |
| **GET** | `/api/books` | Mengambil semua data buku |
| **GET** | `/api/books/:id` | Mengambil detail 1 data buku berdasarkan ID |
| **POST** | `/api/books` | Menambahkan buku baru |
| **PUT** | `/api/books/:id` | Mengupdate data buku berdasarkan ID |
| **DELETE** | `/api/books/:id` | Menghapus data buku berdasarkan ID |
