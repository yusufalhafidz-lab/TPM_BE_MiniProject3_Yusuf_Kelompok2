// Menghapus file di folder uploads (diam saja kalau file tidak ada)
import fs from "fs/promises";
import path from "path";

export const hapusFile = async (namaFile) => {
  if (!namaFile) return;
  try {
    await fs.unlink(path.join(process.cwd(), "uploads", namaFile));
  } catch (error) {
    // file sudah tidak ada, abaikan
  }
};
