// Pengaturan Nodemailer (terhubung ke Mailtrap Sandbox lewat .env)
import nodemailer from "nodemailer";
import { config } from "./app.config.js";

const transporter = nodemailer.createTransport({
  host: config.mail.host,
  port: config.mail.port,
  auth: { user: config.mail.user, pass: config.mail.pass },
  // batas waktu pendek supaya register tidak menggantung kalau email bermasalah
  connectionTimeout: 5000,
  greetingTimeout: 5000,
  socketTimeout: 5000,
});

export const sendWelcomeEmail = async ({ name, email }) => {
  return transporter.sendMail({
    from: config.mail.from,
    to: email,
    subject: "Selamat datang di Pelacak Tugas Kuliah",
    text: `Halo ${name},\n\nAkunmu berhasil dibuat. Sekarang kamu bisa mencatat tugas kuliah dan deadline-nya.\n\nSalam,\nPelacak Tugas Kuliah`,
  });
};
