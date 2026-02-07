import { z } from "zod";

export const registerUserSchema = z.object({
    name: z
        .string()
        .min(3, "Name must be at least 3 characters long")
        .trim(),

    email: z
        .email("Invalid email address")
        .toLowerCase(),
     
    password: z
        .string()
        .min(8, "Password must be exactly 8 characters") 
        .regex(/[A-Z]/, "Password must contain at least 1 capital letter")
        .regex(/[0-9]/, "Password must contain at least 1 number")
        .regex(/[^A-Za-z0-9]/, "Password must contain at least 1 special character"),
    
    role: z
        .enum  (["admin", "staff"]).optional(),      

});

export const loginUserSchema = z.object({
    email: z
        .email("Invalid email address")
        .toLowerCase(),
    
    password: z
        .string()
        .min(8, "Password must be exactly 8 characters"),
});

export type registerUserInput = z.infer<typeof registerUserSchema>;
export type loginUserInput = z.infer<typeof loginUserSchema>;


























// export const registerSchema = z.object({
//   name: z.string().min(2, "Name must be at least 2 characters"),
//   email: z.string().email("Invalid email"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
//   role: z.enum(["admin", "staff"]).optional(),
// });

// export const loginSchema = z.object({
//   email: z.string().email("Invalid email"),
//   password: z.string().min(1, "Password is required"),
// });

// export type RegisterInput = z.infer<typeof registerSchema>;
// export type LoginInput = z.infer<typeof loginSchema>;