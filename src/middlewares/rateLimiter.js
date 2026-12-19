// Membatasi percobaan login/register (mencegah brute-force)
import rateLimit from "express-rate-limit";

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  limit: 10,                // maksimal 10 request per IP dalam 15 menit
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Terlalu banyak percobaan. Coba lagi dalam 15 menit." },
});
