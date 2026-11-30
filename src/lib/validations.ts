import { z } from "zod";

export const PROJECT_TYPES = [
  "Residential Construction",
  "Commercial Construction",
  "Industrial Construction",
  "Renovation & Improvement",
  "Contractor / Bulk Supply"
] as const;

export const enquiryFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => {
        const digits = val.replace(/\D/g, "");
        return digits.length >= 10 && digits.length <= 15;
      },
      { message: "Please enter a valid 10 to 15 digit phone number." }
    ),
  email: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      { message: "Please enter a valid email address or leave it blank." }
    ),
  productCategories: z
    .array(z.string())
    .min(1, "Please select at least one product category."),
  requiredQuantity: z
    .string()
    .trim()
    .max(150, "Keep quantity summary under 150 characters.")
    .optional(),
  projectType: z
    .string()
    .trim()
    .min(1, "Please select your project type."),
  projectLocation: z
    .string()
    .trim()
    .min(2, "Please enter your project site locality or city.")
    .max(140, "Location must be under 140 characters."),
  message: z
    .string()
    .trim()
    .min(5, "Please add a brief note about your requirement (at least 5 characters).")
    .max(1200, "Message must be under 1,200 characters.")
});

export type EnquiryFormValues = z.infer<typeof enquiryFormSchema>;
