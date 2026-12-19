// Logika CRUD untuk mata kuliah (Category)
import prisma from "../utils/prismaClient.js";
import { success } from "../utils/response.js";
import { AppError } from "../middlewares/errorHandler.js";

export const getCategories = async (req, res, next) => {
  try {
    const categories = await prisma.category.findMany({
      include: { _count: { select: { items: true } } }, // jumlah tugas per mata kuliah
      orderBy: { name: "asc" },
    });
    return success(res, categories, "Berhasil mengambil daftar mata kuliah");
  } catch (error) {
    next(error);
  }
};

export const getCategoryById = async (req, res, next) => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: req.params.id },
      include: { items: true }, // sertakan semua tugasnya
    });
    if (!category) {
      throw new AppError(404, "Mata kuliah tidak ditemukan");
    }
    return success(res, category, "Berhasil mengambil mata kuliah");
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const { name, lecturer } = req.body;
    const category = await prisma.category.create({
      data: { name: name.trim(), lecturer },
    });
    return success(res, category, "Mata kuliah berhasil dibuat", 201);
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { name, lecturer } = req.body;
    const category = await prisma.category.update({
      where: { id: req.params.id },
      data: { name: name.trim(), lecturer },
    });
    return success(res, category, "Mata kuliah berhasil diubah");
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    await prisma.category.delete({ where: { id: req.params.id } });
    return res.status(204).send();
  } catch (error) {
    if (error.code === "P2003") {
      return next(new AppError(400, "Mata kuliah masih memiliki tugas. Hapus tugasnya dulu"));
    }
    next(error);
  }
};
