// Mengisi database: 2 pengguna, 5 mata kuliah, 20 tugas (10 milik tiap pengguna)
import bcrypt from "bcryptjs";
import prisma from "../src/utils/prismaClient.js";

const dataAwal = [ // ini generate AI, males bikin dummy
  { name: "Back End", lecturer: "Pak Jaya", tugas: [["Mini Project 1", -3], ["Mini Project 2", 5], ["Latihan REST API", 2], ["Quiz Prisma", 9]] },
  { name: "Front End", lecturer: "Bu Rina", tugas: [["Landing Page", -1], ["Latihan Flexbox", 3], ["Project React", 12], ["Quiz DOM", 6]] },
  { name: "Basis Data", lecturer: "Pak Dimas", tugas: [["Desain ERD", -4], ["Latihan Query JOIN", 1], ["Normalisasi Tabel", 7], ["Quiz SQL", 10]] },
  { name: "Matematika", lecturer: "Bu Sari", tugas: [["Soal Integral", -2], ["Soal Matriks", 4], ["Latihan Limit", 8], ["Rangkuman Bab 5", 13]] },
  { name: "Bahasa Inggris", lecturer: "Mr. Andy", tugas: [["Essay 300 Kata", 0], ["Presentasi Kelompok", 11], ["Latihan Grammar", 2], ["Vocabulary Quiz", 14]] },
];

const hariDariSekarang = (hari) => new Date(Date.now() + hari * 24 * 60 * 60 * 1000);

const main = async () => {
  // ngehapus data lama. (Dihapos dlu, ntar rusak)
  await prisma.item.deleteMany(); // makek await, buat async
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash("password123", 10);
  const users = [];
  for (const [name, email] of [["Yusup", "yusup@example.com"], ["Yusup2", "yusup2@example.com"]]) {
    users.push(await prisma.user.create({ data: { name, email, password } }));
  }

  const categories = [];
  for (const { name, lecturer } of dataAwal) {
    categories.push(await prisma.category.create({ data: { name, lecturer } }));
  }

  // tugas dibagi ke yusup ama yusup2 // ini format utama dibuat ai
  const items = dataAwal.flatMap((matkul, i) =>
    matkul.tugas.map(([title, hari], j) => ({
      title,
      deadline: hariDariSekarang(hari),
      note: "Data dummy",
      done: hari < 0,
      categoryId: categories[i].id,
      userId: users[j % 2].id,
    }))
  );
  await prisma.item.createMany({ data: items });

  console.log(`Seed selesai: ${users.length} user, ${categories.length} mata kuliah, ${items.length} tugas`);
  console.log("Login contoh: yusup@example.com / password123");
};

main()
  .catch((error) => {
    console.error("Seed gagal:", error); // klok eror
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
