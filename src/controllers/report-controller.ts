import { Request, Response } from "express";
import Product from "../models/product-model";
import StockHistory from "../models/stockHistory-model"

export const getLowStockProducts = async (req: Request, res: Response) => {
  try {
    const thresholdRaw = Number(req.query.threshold);
    const threshold = Number.isNaN(thresholdRaw) ? 10 : thresholdRaw;

    const products = await Product.find({ quantity: { $lt: threshold }, isDeleted: false })
      .populate("category")
      .populate("supplier");

    return res.status(200).json({
      success: true,
      data: products,
      message: `Products with quantity less than ${threshold}`,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch low-stock products",
    });
  }
};

export const getStockHistory = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;

    const history = await StockHistory.find({ product: productId })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: history,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch stock history",
    });
  }
};