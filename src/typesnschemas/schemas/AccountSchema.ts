import { z } from "zod";

export const accountprofileSettingsSchema = z.object({
  username: z
    .string()
    .min(4, "Username must be at least 4 characters long")
    .max(20, "Username cannot exceed 20 characters")
    .regex(/^[a-zA-Z][a-zA-Z0-9]*$/, "Username must start with a letter and can only contain letters and numbers"),
  email: z.email("Please enter a valid email address"),
});

export type AccountProfileSettingsType = z.infer<typeof accountprofileSettingsSchema>;

export const sendEmailSchema = z.object({
  title: z.string().nonempty("Email title cannot be empty"),
  message: z.string().nonempty("Email message cannot be empty"),
});

export type SendEmailType = z.infer<typeof sendEmailSchema>;
