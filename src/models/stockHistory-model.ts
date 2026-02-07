import mongoose, { Schema, Document, Types } from "mongoose";

export interface IStockHistory extends Document {
  product: Types.ObjectId;
  change: number; 
  newQuantity: number;
  createdAt: Date;
  updatedBy: Types.ObjectId;
}

const stockHistorySchema = new Schema<IStockHistory>(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    change: { type: Number, required: true },
    newQuantity: { type: Number, required: true },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model<IStockHistory>("StockHistory", stockHistorySchema);
