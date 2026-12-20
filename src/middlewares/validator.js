// Ngecek input
import { AppError } from "./errorHandler.js";

export const validateId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return next(new AppError(400, "ID harus berupa angka bulat positif"));
  }
  req.params.id = id; // teks ke angkak
  next();
};

const emailValid = (email) => typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body || {};

  if (typeof name !== "string" || name.trim() === "") { // klo kosong nama
    return next(new AppError(400, "name wajib diisi"));
  }
  if (!emailValid(email)) {   // ngecek email klok ngga valid
    return next(new AppError(400, "email tidak valid"));
  }
  if (typeof password !== "string" || password.length < 8) {
    return next(new AppError(400, "password minimal 8 karakter"));
  }
  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body || {};

  if (!emailValid(email) || typeof password !== "string" || password === "") {
    return next(new AppError(400, "email dan password wajib diisi dengan benar"));
  }
  next();
};

export const validateCategory = (req, res, next) => {
  const { name, lecturer } = req.body || {};

  if (typeof name !== "string" || name.trim() === "") {
    return next(new AppError(400, "name wajib diisi"));
  }
  if (lecturer !== undefined && lecturer !== null && typeof lecturer !== "string") {
    return next(new AppError(400, "lecturer harus berupa teks"));
  }
  next();
};

export const validateItem = (req, res, next) => {
  const body = req.body || {};

  // Lewat form-data semua nilai berupa teks, jadi diubah dulu ke tipe aslinya
  const categoryId = typeof body.categoryId === "string" && body.categoryId.trim() !== ""
    ? Number(body.categoryId)
    : body.categoryId;
  let done = body.done;
  if (done === "true") done = true;
  if (done === "false") done = false;

  const { title, deadline, note } = body;

  if (typeof title !== "string" || title.trim() === "") {
    return next(new AppError(400, "title wajib diisi"));
  }
  if (typeof deadline !== "string" || Number.isNaN(new Date(deadline).getTime())) {
    return next(new AppError(400, "deadline wajib berupa tanggal yang valid, contoh 2026-12-31"));
  }
  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    return next(new AppError(400, "categoryId wajib berupa angka bulat positif"));
  }
  if (note !== undefined && note !== null && typeof note !== "string") {
    return next(new AppError(400, "note harus berupa teks"));
  }
  if (done !== undefined && typeof done !== "boolean") {
    return next(new AppError(400, "done harus true atau false"));
  }

  req.body = { ...body, categoryId, done };
  next();
};
