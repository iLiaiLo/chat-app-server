import * as z from "zod";

const signupSchema = {
  username: z
    .string()
    .trim()
    .min(1, "username should be at least 1 character long"),
  email: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  password: z
    .string()
    .trim()
    .min(6, "password must be at least 6 characters long"),
  confirmPassword: z
    .string()
    .trim()
    .min(6, "password must be at least 6 characters long"),
};

const loginSchema = {
  username: z
    .string()
    .trim()
    .min(1, "username should be at least 1 character long"),
  password: z
    .string()
    .trim()
    .min(6, "password must be at least 6 characters long"),
};

export { signupSchema, loginSchema };
