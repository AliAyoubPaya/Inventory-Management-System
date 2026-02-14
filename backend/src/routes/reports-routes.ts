import { Router } from "express";
import { protect } from "../middlewares/auth-middleware";
import { authorizeRoles } from "../middlewares/role-middleware";
import {
  getLowStockProducts,
  getStockHistory,
} from "../controllers/report-controller";

const router = Router();

router.get("/low-stock", protect, authorizeRoles("admin"), getLowStockProducts);
router.get("/stock-history/:productId", protect, authorizeRoles("admin"), getStockHistory);

export default router;
