import { z } from "zod";

const emailField = z
  .string()
  .trim()
  .min(1, "Email is required")
  .regex(/^\S+@\S+\.\S+$/, "Invalid email address");

const passwordField = z
  .string()
  .min(1, "Password is required")
  .min(6, "Password must be at least 6 characters");

export const schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .min(3, "Name must be at least 3 characters"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .min(10, "Phone number must be at least 10 digits"),
  city: z
    .string()
    .trim()
    .min(1, "City is required")
    .min(2, "City must be at least 2 characters"),
  email: emailField,
  password: passwordField,
});

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Password is required"),
});
