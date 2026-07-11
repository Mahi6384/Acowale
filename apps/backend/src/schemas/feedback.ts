import { z } from "zod";

export const feedbackSchema = z.object({
    category: z.enum([
        "BUG",
        "FEATURE_REQUEST",
        "GENERAL",
        "COMPLAINT",
        "PRAISE",
    ]),

    comment: z
        .string()
        .min(1, "Comment is required")
        .max(1000, "Comment is too long"),

    email: z.string().email("Invalid email address").optional(),
    rating: z
        .number()
        .min(1, "Rating must be at least 1")
        .max(5, "Rating must be at most 5")
        .optional(),
});

export const feedbackQuerySchema = z.object({
    category: z
        .enum(["BUG", "FEATURE_REQUEST", "GENERAL", "COMPLAINT", "PRAISE"])
        .optional(),
    q: z.string().optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
});

export type createFeedbackSchema = z.infer<typeof feedbackSchema>;
