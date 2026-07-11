import { Request, Response } from "express";
import { prisma } from "../prisma";
import { feedbackSchema } from "../schemas/feedback";

export async function createFeedback(req: Request, res: Response) {
    // 1. VALIDATE the incoming body at the boundary
    const parsed = feedbackSchema.safeParse(req.body);

    if (!parsed.success) {
        return res.status(400).json({
            error: "Validation failed",
            details: parsed.error.issues,
        });
    }

    // 2. INSERT the clean data — Prisma sets id, status(NEW), createdAt
    const feedback = await prisma.feedback.create({
        data: parsed.data,
    });

    // 3. RESPOND 201 Created with the new record
    return res.status(201).json(feedback);
}
