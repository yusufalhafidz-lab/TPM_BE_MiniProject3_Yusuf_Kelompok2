// Membatasi percobaan login/register (mencegah brute-force)
import rateLimit from "express-rate-limit";

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // ini 15 mnt si (klo ngga salah)
  limit: 10,                // maksimal 10 kali, klo lebih ntar eror429 klo g salah
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Terlalu banyak percobaan. Coba lagi dalam 15 menit." }, // kebanyakan nyobak
});
