import fs from "fs";

// Error buatan sendiri, membawa kode status HTTP
export class AppError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Dipakai kalau alamat yang diminta tidak ada
export const notFound = (req, res, next) => {
  next(new AppError(404, `Rute ${req.method} ${req.originalUrl} tidak ditemukan`));
};

// Penampung semua error (harus punya 4 parameter)
export const errorHandler = (err, req, res, next) => {
  // Kalau ada file baru yang sempat terunggah tapi prosesnya gagal, hapus filenya
  if (req.file) {
    fs.unlink(req.file.path, () => {});
  }

  let statusCode = err.statusCode || 500;
  let message = err.message;

  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Format JSON tidak valid";
  } else if (err.name === "MulterError") {
    statusCode = 400;
    message = err.code === "LIMIT_FILE_SIZE"
      ? "Ukuran gambar maksimal 2 MB"
      : "Upload gagal. Gunakan field bernama 'image' untuk file gambar";
  } else if (err.code === "P2025") {
    statusCode = 404;
    message = "Data tidak ditemukan";
  } else if (err.code === "P2002") {
    statusCode = 400;
    message = "Data sudah ada (nilai harus unik)";
  } else if (err.code === "P2003") {
    statusCode = 400;
    message = "Relasi tidak valid (categoryId tidak ditemukan)";
  }

  if (statusCode === 500) {
    console.error(err);
    message = "Terjadi kesalahan pada server";
  }

  res.status(statusCode).json({ success: false, message });
};
