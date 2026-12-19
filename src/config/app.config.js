// Membaca pengaturan dari file .env
import "dotenv/config";

export const config = {
  port: process.env.PORT || 3000,
  corsOrigin: process.env.CORS_ORIGIN || "*",
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1h",
  mail: {
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT) || 2525,
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
    from: process.env.MAIL_FROM || "Pelacak Tugas <no-reply@pelacaktugas.test>",
  },
};

if (!config.jwtSecret) {
  throw new Error("JWT_SECRET belum diisi di file .env");
}
