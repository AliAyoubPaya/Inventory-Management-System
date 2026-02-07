import { Router } from "express";
import {
  createSupplier,
  getSuppliers,
  getSupplier,
  updateSupplier,
  deleteSupplier,
} from "../controllers/supplier-controller";
import { protect } from "../middlewares/auth-middleware";
import { authorizeRoles } from "../middlewares/role-middleware";

const router = Router();

// Admin can create, update, delete
router.post("/", protect, authorizeRoles("admin"), createSupplier);
router.put("/:id", protect, authorizeRoles("admin"), updateSupplier);
router.delete("/:id", protect, authorizeRoles("admin"), deleteSupplier);

// Admin + Staff can view
router.get("/", protect, authorizeRoles("admin", "staff"), getSuppliers);
router.get("/:id", protect, authorizeRoles("admin", "staff"), getSupplier);

export default router;
