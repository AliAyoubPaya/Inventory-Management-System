import { Request, Response } from "express";
import Supplier from "../models/supplier-model";
import {
  createSupplierSchema,
  updateSupplierSchema,
  CreateSupplierInput,
  UpdateSupplierInput,
} from "../validators/supplier-schema";

export const createSupplier = async (
  req: Request<{}, {}, CreateSupplierInput>,
  res: Response
) => {
  try {
    const parsed = createSupplierSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        errors: parsed.error.issues.map((err) => err.message),
      });
    }

    const { name, email, phone, address } = parsed.data;

    const existing = await Supplier.findOne({ email });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Supplier with this email already exists",
      });
    }

    const supplier = await Supplier.create({ name, email, phone, address });

    return res.status(201).json({
      success: true,
      message: "Supplier created successfully",
      data: supplier,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create supplier",
    });
  }
};

export const getSuppliers = async (req: Request, res: Response) => {
  try {
    const suppliers = await Supplier.find({ isDeleted: false });
    return res.status(200).json({ success: true, data: suppliers });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch suppliers",
    });
  }
};

export const getSupplier = async (req: Request, res: Response) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier || supplier.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found",
      });
    }

    return res.status(200).json({ success: true, data: supplier });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch supplier",
    });
  }
};

export const updateSupplier = async (
  req: Request<{ id: string }, {}, UpdateSupplierInput>,
  res: Response
) => {
  try {
    const parsed = updateSupplierSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        errors: parsed.error.issues.map((err) => err.message),
      });
    }

    const supplier = await Supplier.findByIdAndUpdate(
      req.params.id,
      parsed.data,
      { new: true }
    );

    if (!supplier) {
      return res.status(404).json({ success: false, message: "Supplier not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Supplier updated successfully",
      data: supplier,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update supplier",
    });
  }
};

export const deleteSupplier = async (req: Request, res: Response) => {
  try {
    const supplier = await Supplier.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );

    if (!supplier) {
      return res.status(404).json({ success: false, message: "Supplier not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Supplier deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete supplier",
    });
  }
};
