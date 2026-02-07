import mongoose, { Schema, Document, Types } from "mongoose";

export interface IProduct extends Document {
  name: string;
  sku: string;
  price: number;
  quantity: number;
  category?: Types.ObjectId;
  supplier?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  isDeleted: boolean;
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    sku: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, default: 0 },
    category: { type: Schema.Types.ObjectId, ref: "Category" },
    supplier: { type: Schema.Types.ObjectId, ref: "Supplier" },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IProduct>("Product", productSchema);
