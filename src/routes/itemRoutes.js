import express from "express";
import { getItems, getItemById, createItem, updateItem, deleteItem } from "../controllers/itemController.js";
import { validateId, validateItem } from "../middlewares/validator.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { uploadImage } from "../middlewares/upload.js";

const router = express.Router();

router.use(authenticate); // semua rute tugas wajib login

router.get("/", getItems);
router.get("/:id", validateId, getItemById);
router.post("/", uploadImage, validateItem, createItem);
router.put("/:id", validateId, uploadImage, validateItem, updateItem);
router.delete("/:id", validateId, deleteItem);

export default router;
