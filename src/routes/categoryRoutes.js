import express from "express";
import { getCategories, getCategoryById, createCategory, updateCategory, deleteCategory } from "../controllers/categoryController.js";
import { validateId, validateCategory } from "../middlewares/validator.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(authenticate); // wajib login

router.get("/", getCategories);
router.get("/:id", validateId, getCategoryById);
router.post("/", validateCategory, createCategory);
router.put("/:id", validateId, validateCategory, updateCategory);
router.delete("/:id", validateId, deleteCategory);

export default router;
