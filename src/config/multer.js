// Pengaturan Multer: tempat simpan, nama file, jenis file, dan batas ukuran
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { AppError } from "../middlewares/errorHandler.js";

export const UPLOAD_DIR = path.join(process.cwd(), "uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    // nama acak supaya tidak bentrok dan tidak bisa ditebak
    cb(null, `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const diizinkan = ["image/jpeg", "image/png", "image/webp"];
  if (!diizinkan.includes(file.mimetype)) {
    return cb(new AppError(400, "Hanya file gambar (jpg, png, webp) yang diperbolehkan"));
  }
  cb(null, true);
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB
});
