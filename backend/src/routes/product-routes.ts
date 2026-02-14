import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  updateStock,
} from "../controllers/product-controller";
import { protect } from "../middlewares/auth-middleware";
import { authorizeRoles } from "../middlewares/role-middleware";

const router = Router();

// Protect all routes
router.use(protect);

// Admin only routes
router.post("/", authorizeRoles("admin"), createProduct);
router.put("/:id", authorizeRoles("admin"), updateProduct);
router.delete("/:id", authorizeRoles("admin"), deleteProduct);
router.patch("/:id/stock", authorizeRoles("admin"), updateStock);

// Admin + Staff routes
router.get("/", authorizeRoles("admin", "staff"), getProducts);
router.get("/:id", authorizeRoles("admin", "staff"), getProduct);

export default router;
