// Penjaga rute: hanya request dengan token JWT yang valid boleh lewat
import jwt from "jsonwebtoken";
import { config } from "../config/app.config.js";
import { AppError } from "./errorHandler.js";

export const authenticate = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) {
    return next(new AppError(401, "Token tidak ditemukan. Kirim header Authorization: Bearer <token>"));
  }

  const [tipe, token] = header.split(" ");
  if (tipe !== "Bearer" || !token) {
    return next(new AppError(401, "Format header salah. Gunakan: Authorization: Bearer <token>"));
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret);
    req.user = { id: payload.id, email: payload.email };
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return next(new AppError(401, "Token sudah kedaluwarsa, silakan login lagi"));
    }
    return next(new AppError(401, "Token tidak valid"));
  }
};
