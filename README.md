# Sistem Informasi Pengelolaan Kas Masuk dan Kas Keluar RA Hikmatul Muqoronah

## Deskripsi Aplikasi

Sistem Informasi Pengelolaan Kas Masuk dan Kas Keluar merupakan aplikasi berbasis web yang digunakan untuk membantu pengelolaan keuangan pada RA Hikmatul Muqoronah. Aplikasi ini memudahkan admin dalam mencatat transaksi kas masuk dan kas keluar, mengelola kategori transaksi, melihat laporan keuangan, serta melakukan pencarian dan penyaringan data transaksi.

Aplikasi ini dibangun menggunakan Next.js sebagai framework frontend dan backend, PostgreSQL sebagai database, serta Tailwind CSS untuk tampilan antarmuka.

---

## Teknologi yang Digunakan

- Next.js
- React.js
- TypeScript
- Tailwind CSS
- PostgreSQL
- Node.js

---

## Fitur

### Dashboard
- Menampilkan saldo kas terkini
- Menampilkan ringkasan kas masuk
- Menampilkan ringkasan kas keluar

### Kas Masuk
- Tambah data kas masuk
- Edit data kas masuk
- Hapus data kas masuk
- Pencarian data
- Pagination

### Kas Keluar
- Tambah data kas keluar
- Edit data kas keluar
- Hapus data kas keluar
- Pencarian data
- Pagination

### Laporan Kas
- Menampilkan seluruh transaksi
- Filter berdasarkan tanggal
- Filter berdasarkan kategori
- Filter berdasarkan jenis transaksi
- Pencarian transaksi
- Export PDF
- Export Excel

---

# Struktur Database

Database menggunakan PostgreSQL.

Relasi tabel:

- kategori_masuk → kas_masuk
- kategori_keluar → kas_keluar

---

# Cara Menjalankan Aplikasi

## 1. Clone Repository

```bash
git clone https://github.com/HildaHuliatus/uas_pemweb2.git
```

Masuk ke folder project

```bash
cd uas_pemweb2
```

---

## 2. Install Dependency

```bash
npm install
```

---

## 3. Buat Database PostgreSQL

-- =====================================
-- TABLE USERS
-- =====================================

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================
-- TABLE KATEGORI MASUK
-- =====================================

CREATE TABLE kategori_masuk (
    id SERIAL PRIMARY KEY,
    nama_kategori VARCHAR(100) NOT NULL
);

-- =====================================
-- TABLE KATEGORI KELUAR
-- =====================================

CREATE TABLE kategori_keluar (
    id SERIAL PRIMARY KEY,
    nama_kategori VARCHAR(100) NOT NULL
);

-- =====================================
-- TABLE KAS MASUK
-- =====================================

CREATE TABLE kas_masuk (
    id SERIAL PRIMARY KEY,
    tanggal DATE NOT NULL,
    kategori_id INTEGER NOT NULL,
    sumber VARCHAR(150) NOT NULL,
    jumlah NUMERIC(15,2) NOT NULL,
    keterangan TEXT,
    created_by INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_kas_masuk_kategori
        FOREIGN KEY (kategori_id)
        REFERENCES kategori_masuk(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_kas_masuk_user
        FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

-- =====================================
-- TABLE KAS KELUAR
-- =====================================

CREATE TABLE kas_keluar (
    id SERIAL PRIMARY KEY,
    tanggal DATE NOT NULL,
    kategori_id INTEGER NOT NULL,
    penerima VARCHAR(150) NOT NULL,
    jumlah NUMERIC(15,2) NOT NULL,
    keterangan TEXT,
    created_by INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_kas_keluar_kategori
        FOREIGN KEY (kategori_id)
        REFERENCES kategori_keluar(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_kas_keluar_user
        FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

---

## 4. Konfigurasi Environment

Buat file

```
.env.local
```

Isi dengan konfigurasi database PostgreSQL.

Contoh:

DB_HOST=localhost
DB_PORT=5432
DB_NAME=UAS
DB_USER=postgres
DB_PASSWORD=hilda

Sesuaikan:

- username PostgreSQL
- password PostgreSQL
- nama database

---

## 5. Jalankan Aplikasi

```bash
npm run dev
```

Aplikasi akan berjalan pada : http://localhost:3000


## Akun Login

Contoh akun:

Username : admin
Password : admin123

## Struktur Folder

```
app/
components/
lib/
public/
README.md
package.json
```

---

## Developer

Nama : Hilda Huliatus Sa'diyah

Mata Kuliah : Pemrograman Web 2

Universitas Teknologi Bandung