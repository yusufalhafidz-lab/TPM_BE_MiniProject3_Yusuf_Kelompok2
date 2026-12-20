// Register dan login
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../utils/prismaClient.js";
import { success } from "../utils/response.js";
import { AppError } from "../middlewares/errorHandler.js";
import { config } from "../config/app.config.js";
import { sendWelcomeEmail } from "../config/mailer.js";

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const emailBersih = email.trim().toLowerCase();

    const sudahAda = await prisma.user.findUnique({ where: { email: emailBersih } });
    if (sudahAda) {
      throw new AppError(409, "Email sudah terdaftar");
    }

    const passwordHash = await bcrypt.hash(password, 10); // ngacak pw
    const user = await prisma.user.create({
      data: { name: name.trim(), email: emailBersih, password: passwordHash },
      select: { id: true, name: true, email: true, createdAt: true }, 
    });

    // Email gagal tidak boleh membatalkan registrasi
    let emailTerkirim = true;
    try {
      await sendWelcomeEmail(user);
    } catch (error) {
      emailTerkirim = false;
      console.error("Gagal mengirim email selamat datang:", error.message);
    }

    const pesan = emailTerkirim
      ? "Registrasi berhasil"
      : "Registrasi berhasil, tetapi email selamat datang gagal dikirim";
    return success(res, { user, emailTerkirim }, pesan, 201);
  } catch (error) {
    next(error);
  }
};
// yg ini login

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });

    // Pesan sengaja sama supaya orang tidak bisa menebak email mana yang terdaftar
    const passwordBenar = user ? await bcrypt.compare(password, user.password) : false;
    if (!user || !passwordBenar) {
      throw new AppError(401, "Email atau password salah");
    }

    const token = jwt.sign({ id: user.id, email: user.email }, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    });

    return success(res, { token, user: { id: user.id, name: user.name, email: user.email } }, "Login berhasil");
  } catch (error) {
    next(error);
  }
};
