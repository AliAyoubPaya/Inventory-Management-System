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

router.post("/", protect, authorizeRoles("admin"), createProduct);
router.put("/:id", protect, authorizeRoles("admin"), updateProduct);
router.delete("/:id", protect, authorizeRoles("admin"), deleteProduct);
router.patch("/stock/:id", protect, authorizeRoles("admin"), updateStock);
router.get("/", protect, authorizeRoles("admin", "staff"), getProducts);
router.get("/:id", protect, authorizeRoles("admin", "staff"), getProduct);

export default router;
