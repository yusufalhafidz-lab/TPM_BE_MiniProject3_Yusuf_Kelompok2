// CRUD tugas. Setiap tugas milik satu user (ownership)
import prisma from "../utils/prismaClient.js";
import { success } from "../utils/response.js";
import { AppError } from "../middlewares/errorHandler.js";
import { hapusFile } from "../utils/file.js";

// Mengambil tugas, lalu memastikan pemiliknya adalah user yang sedang login
const ambilTugasMilik = async (id, userId) => {
  const item = await prisma.item.findUnique({ where: { id } });
  if (!item) {
    throw new AppError(404, "Tugas tidak ditemukan");
  }
  if (item.userId !== userId) {
    throw new AppError(403, "Kamu tidak berhak mengakses tugas milik pengguna lain");
  }
  return item;
};

export const getItems = async (req, res, next) => {
  try {
    const { categoryId, done } = req.query;
    const where = { userId: req.user.id }; // hanya tugas milik sendiri

    if (categoryId !== undefined) {
      if (Number.isNaN(Number(categoryId))) {
        throw new AppError(400, "categoryId harus berupa angka");
      }
      where.categoryId = Number(categoryId);
    }
    if (done !== undefined) {
      where.done = done === "true";
    }

    const items = await prisma.item.findMany({
      where,
      include: { category: true },
      orderBy: { deadline: "asc" },
    });
    return success(res, items, "Berhasil mengambil daftar tugas");
  } catch (error) {
    next(error);
  }
};

export const getItemById = async (req, res, next) => {
  try {
    await ambilTugasMilik(req.params.id, req.user.id);
    const item = await prisma.item.findUnique({
      where: { id: req.params.id },
      include: { category: true },
    });
    return success(res, item, "Berhasil mengambil tugas");
  } catch (error) {
    next(error);
  }
};

export const createItem = async (req, res, next) => {
  try {
    const { title, deadline, note, done, categoryId } = req.body;
    const item = await prisma.item.create({
      data: {
        title: title.trim(),
        deadline: new Date(deadline),
        note,
        done,
        categoryId,
        userId: req.user.id,
        image: req.file ? req.file.filename : null,
      },
      include: { category: true },
    });
    return success(res, item, "Tugas berhasil dibuat", 201);
  } catch (error) {
    next(error); // errorHandler akan menghapus file yang baru diunggah
  }
};

export const updateItem = async (req, res, next) => {
  try {
    const lama = await ambilTugasMilik(req.params.id, req.user.id);
    const gambarLama = lama.image; // dicatat dulu sebelum data diubah
    const { title, deadline, note, done, categoryId } = req.body;

    const data = { title: title.trim(), deadline: new Date(deadline), note, done, categoryId };
    if (req.file) {
      data.image = req.file.filename;
    }

    const item = await prisma.item.update({
      where: { id: req.params.id },
      data,
      include: { category: true },
    });

    // Database sukses, baru hapus gambar lama
    if (req.file && gambarLama) {
      await hapusFile(gambarLama);
    }
    return success(res, item, "Tugas berhasil diubah");
  } catch (error) {
    next(error);
  }
};

export const deleteItem = async (req, res, next) => {
  try {
    const lama = await ambilTugasMilik(req.params.id, req.user.id);
    await prisma.item.delete({ where: { id: req.params.id } });
    await hapusFile(lama.image);
    return res.status(204).send();
  } catch (error) {
    next(error);
  }
};
