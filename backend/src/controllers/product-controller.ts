import { Request, Response } from "express";
import Product from "../models/product-model";
import StockHistory from "../models/stockHistory-model";
import {
  createProductSchema,
  updateProductSchema,
  CreateProductInput,
  UpdateProductInput,
} from "../validators/product-schema";
import { AuthRequest } from "../middlewares/auth-middleware";

export const createProduct = async (
  req: Request<{}, {}, CreateProductInput>,
  res: Response
) => {
  try {
    const parsed = createProductSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        errors: parsed.error.issues.map((err) => err.message),
      });
    }

    const { name, sku, price, quantity, category, supplier } = parsed.data;

    const existing = await Product.findOne({ sku });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Product with this SKU already exists",
      });
    }

    if (quantity < 0) {
      return res.status(400).json({
        success: false,
        message: "Quantity cannot be negative",
      });
    }

    const product = await Product.create({
      name,
      sku,
      price,
      quantity,
      category,
      supplier,
    });

    let warning: string | null = null;
    if (quantity < 10) warning = "Low stock warning: quantity < 10";

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
      warning,
    });
  } catch (error) {
    console.error("Create Product Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create product",
    });
  }
};

export const getProducts = async (req: Request, res: Response) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
    const category = req.query.category as string;
    const supplier = req.query.supplier as string;

    const filter: any = { isDeleted: false };
    if (category) filter.category = category;
    if (supplier) filter.supplier = supplier;

    const total = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .populate("category")
      .populate("supplier")
      .skip((page - 1) * limit)
      .limit(limit);

    return res.status(200).json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: products,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch products" });
  }
};

export const getProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("category")
      .populate("supplier");

    if (!product || product.isDeleted) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    return res.status(200).json({ success: true, data: product });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch product" });
  }
};

export const updateProduct = async (
  req: Request<{ id: string }, {}, UpdateProductInput>,
  res: Response
) => {
  try {
    const parsed = updateProductSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        errors: parsed.error.issues.map((err) => err.message),
      });
    }

    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      parsed.data,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    let warning: string | null = null;
    if (product.quantity < 10) warning = "Low stock warning: quantity < 10";

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
      warning,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update product",
    });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete product",
    });
  }
};

export const updateStock = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { quantity } = req.body;
    if (quantity === undefined) {
      return res.status(400).json({ success: false, message: "Quantity is required" });
    }

    const product = await Product.findById(req.params.id);
    if (!product || product.isDeleted) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const newQuantity = product.quantity + quantity;
    if (newQuantity < 0) {
      return res.status(400).json({ success: false, message: "Stock cannot be negative" });
    }

    product.quantity = newQuantity;
    await product.save();

    await StockHistory.create({
      product: product._id,
      change: quantity,
      newQuantity: product.quantity,
      updatedBy: req.user!.id,
    });

    let warning: string | null = null;
    if (product.quantity < 10) warning = "Low stock warning: quantity < 10";

    return res.status(200).json({
      success: true,
      message: "Stock updated successfully",
      data: product,
      warning,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update stock",
    });
  }
};
