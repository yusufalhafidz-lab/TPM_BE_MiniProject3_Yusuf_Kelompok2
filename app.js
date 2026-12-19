// Menyusun aplikasi Express (belum dijalankan)
import express from "express";
import path from "path";
import cors from "cors";
import { config } from "./src/config/app.config.js";
import routes from "./src/routes/index.js";
import { notFound, errorHandler } from "./src/middlewares/errorHandler.js";

const app = express();

app.use(cors({ origin: config.corsOrigin })); // izinkan frontend beda alamat
app.use(express.json());                       // baca body JSON

app.use("/uploads", express.static(path.join(process.cwd(), "uploads"))); // gambar bisa dibuka lewat URL

app.get("/", (req, res) => {
  res.json({ success: true, message: "API Pelacak Tugas Kuliah (Week 3) berjalan" });
});

app.use("/api", routes);

app.use(notFound);      // alamat tidak ada
app.use(errorHandler);  // harus paling akhir

export default app;
