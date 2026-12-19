// Middleware upload: menerima 1 file gambar dari field bernama "image"
import { upload } from "../config/multer.js";

export const uploadImage = upload.single("image");
