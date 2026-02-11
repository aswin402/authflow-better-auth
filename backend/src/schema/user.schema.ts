import { z } from "zod";

// Register schema
export const registerSchema = z.object({
  name: z.string().min(2, "Name too short"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 chars"),
});

// Login schema
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});