import {email, z} from "zod";

export const userNameValidation = z
    .string()
    .min(3, { message: "Username must be at least 3 characters long" })
    .max(20, { message: "Username must be at most 20 characters long" })
    .regex(/^[a-zA-Z0-9_]+$/, { message: "Username can only contain letters, numbers, and underscores" });


export const passwordSchema = z
    .string()
    .min(8,'Password should be 8 character long')
    .max(12,'password should not be more than 12 character long')
    .refine((val) => /[A-Z]/.test(val), {
    message: "Password must contain at least one uppercase letter.",
    })
    .refine((val) => /[a-z]/.test(val), {
    message: "Password must contain at least one lowercase letter.",
    })
    .refine((val) => /[0-9]/.test(val), {
    message: "Password must contain at least one number.",
    })
    .refine((val) => /[!@#$%^&*(),.?":{}|<>]/.test(val), {
    message: "Password must contain at least one special character.",
    });

export const signUpSchema = z.object({
    userName : userNameValidation,
    email : z.email({"message": "Enter the valid email address"}),
    password : passwordSchema,
    DateOfBirth : z.date(),
})