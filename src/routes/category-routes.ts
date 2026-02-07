import { Router } from "express";
import {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/category-controller";
import { protect } from "../middlewares/auth-middleware";
import { authorizeRoles } from "../middlewares/role-middleware";

const router = Router();

router.post("/", protect, authorizeRoles("admin"), createCategory);
router.put("/:id", protect, authorizeRoles("admin"), updateCategory);
router.delete("/:id", protect, authorizeRoles("admin"), deleteCategory);
router.get("/", protect, authorizeRoles("admin", "staff"), getCategories);
router.get("/:id", protect, authorizeRoles("admin", "staff"), getCategory);

export default router;
