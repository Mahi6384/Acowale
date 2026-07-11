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

export type createFeedbackSchema = z.infer<typeof feedbackSchema>;
