// Menyusun aplikasi Express (belum dijalankan)
import express from "express";
import path from "path";
import cors from "cors";
import { config } from "./src/config/app.config.js";
import routes from "./src/routes/index.js";
import { notFound, errorHandler } from "./src/middlewares/errorHandler.js"; //ini yg config ai, error trs, nyerah :(

const app = express();

app.use(cors({ origin: config.corsOrigin })); // kata ai suru tambah buat klo beda alamat (pas di review)
app.use(express.json());                       // bbuat ke json

app.use("/uploads", express.static(path.join(process.cwd(), "uploads"))); // bukak pict (dapet dari ai)

app.get("/", (req, res) => {
  res.json({ success: true, message: "API Pelacak Tugas Kuliah (Week 3) berjalan" });
});

app.use("/api", routes);

app.use(notFound);      // ini klo alamat g ada
app.use(errorHandler);  // klo ngg semua baru yg ini satu

export default app;
/* Ini saran dari Ai flow nya kek gini 
cors → express.json() → /uploads 
(menyajikan gambar) → /api  → notFound → errorHandler
*/