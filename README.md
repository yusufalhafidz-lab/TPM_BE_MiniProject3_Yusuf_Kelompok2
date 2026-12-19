# Pelacak Tugas Kuliah - Auth, Upload, Email (Mini Project 3)

Lanjutan Mini Project 2. Ditambah: autentikasi JWT, ownership data, upload gambar (Multer), dan email selamat datang (Nodemailer + Mailtrap).

## Tema
Mahasiswa mencatat tugas kuliah. Sekarang tiap tugas **milik satu pengguna**: pengguna lain tidak bisa melihat, mengubah, atau menghapusnya (403).

## Cara menjalankan
Prasyarat: Node.js 20.19+, MAMP (MySQL), akun Mailtrap.

1. Start MAMP, lalu buat database kosong `tugas_kuliah_w3` lewat phpMyAdmin
2. Salin `.env.example` menjadi `.env`, isi `JWT_SECRET`, kredensial MySQL, dan kredensial SMTP Mailtrap (Email Sandbox > SMTP Settings)
3. `npm install`
4. `npx prisma migrate dev --name init`
5. `npx prisma generate`
6. `npm run seed` (2 user, 5 mata kuliah, 20 tugas. Login contoh: `budi@example.com` / `password123`)
7. `npm run dev` (server di http://localhost:3000)

## Endpoint
| Method | URL | Keterangan |
|---|---|---|
| POST | /api/auth/register | Daftar (password di-hash bcrypt), kirim email selamat datang. Rate limit |
| POST | /api/auth/login | Mengembalikan token JWT. Rate limit |
| GET/POST/PUT/DELETE | /api/categories | Mata kuliah (wajib token) |
| GET | /api/items | Daftar tugas **milik sendiri**. Filter `?categoryId=`, `?done=` |
| GET | /api/items/:id | Detail tugas (403 jika milik orang lain) |
| POST | /api/items | Tambah tugas. JSON atau form-data dengan file `image` |
| PUT | /api/items/:id | Ubah tugas. Gambar lama dihapus jika diganti |
| DELETE | /api/items/:id | Hapus tugas + gambarnya |

Semua rute selain `/api/auth/*` memakai header `Authorization: Bearer <token>`.
Gambar yang diunggah bisa dibuka di `http://localhost:3000/uploads/<nama-file>`.

## Aturan upload
- Field bernama `image`, format jpg/png/webp, maksimal 2 MB
- Disimpan di folder `uploads/` (tidak ikut Git), nama file disimpan di database
- File baru dihapus otomatis jika proses gagal; file lama dihapus jika gambar diganti

## Pengujian
Import `postman_collection.json` ke Postman dan jalankan berurutan dari folder 1 sampai 6. Dua request upload gambar perlu memilih file di field `image` secara manual.
Uji rate limit: kirim "Login password salah" lebih dari 10 kali; request ke-11 mendapat 429.
