import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  sku: z.string().min(2, "SKU must be at least 2 characters"),
  price: z.number().min(0, "Price cannot be negative"),
  quantity: z.number().min(0, "Quantity cannot be negative"),
  category: z.string().optional(),
  supplier: z.string().optional(),
});

export const updateProductSchema = createProductSchema.partial(); 

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
