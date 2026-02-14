import express from "express";
import cors from "cors";

import authRoutes from "./routes/user-routes";
import productRoutes from "./routes/product-routes";
import categoryRoutes from "./routes/category-routes";
import supplierRoutes from "./routes/supplier-routes";
import reportRoutes from "./routes/reports-routes"; 

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/reports", reportRoutes); 

export default app;
