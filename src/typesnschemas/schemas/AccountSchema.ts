import { z } from "zod";

export const accountProfileSettingsSchema = z.object({
  username: z
    .string()
    .min(4, "Username must be at least 4 characters long")
    .max(20, "Username cannot exceed 20 characters")
    .regex(/^[a-zA-Z][a-zA-Z0-9]*$/, "Username must start with a letter and can only contain letters and numbers"),
  email: z.email("Please enter a valid email address"),
});

export type AccountProfileSettingsType = z.infer<typeof accountProfileSettingsSchema>;

export const accountPasswordSettingsSchema = z
  .object({
    currentpassword: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
    newpassword: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
    confirmnewpassword: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
  })
  .refine((data) => data.newpassword === data.confirmnewpassword, {
    message: "Passwords do not match",
    path: ["confirmnewpassword"],
  });

export type AccountPasswordSettingsType = z.infer<typeof accountPasswordSettingsSchema>;


export const twoFactorAuthCodeSchema = z.object({
  twoFactorAuthCode: z.string().length(6, "2FA code must be exactly 6 digits").regex(/^\d+$/, "2FA code must contain only digits"),
});

export type TwoFactorAuthCodeType = z.infer<typeof twoFactorAuthCodeSchema>;