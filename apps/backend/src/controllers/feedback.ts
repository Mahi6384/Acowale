import { Request, Response } from "express";
import { prisma } from "../prisma";
import { feedbackSchema } from "../schemas/feedback";
import { feedbackQuerySchema } from "../schemas/feedback";
import { Prisma } from "@prisma/client";

export async function createFeedback(req: Request, res: Response) {
    // 1. VALIDATE the incoming body at the boundary
    const parsed = feedbackSchema.safeParse(req.body);

    if (!parsed.success) {
        return res.status(400).json({
            error: "Validation failed",
            details: parsed.error.issues,
        });
    }

    //INSERT the clean data — Prisma sets id, status(NEW), createdAt
    const feedback = await prisma.feedback.create({
        data: parsed.data,
    });

    //RESPOND 201 Created with the new record
    return res.status(201).json(feedback);
}

export async function getFeedback(req: Request, res: Response) {
    const parsedQuery = feedbackQuerySchema.safeParse(req.query);
    console.log({ parsedQuery: parsedQuery.data });
    if (!parsedQuery.success) {
        return res.status(400).json({
            error: "Validation failed",
            details: parsedQuery.error.issues,
        });
    }
    const { category, q, page, limit } = parsedQuery.data;

    //BUILD the filter — only add keys that were actually provided
    const where: Prisma.FeedbackWhereInput = {};
    if (category) where.category = category;
    if (q) where.comment = { contains: q, mode: "insensitive" };

    // FETCH the page and the total count — at the same time
    const [data, total] = await Promise.all([
        prisma.feedback.findMany({
            where,
            orderBy: { createdAt: "desc" },
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.feedback.count({ where }),
    ]);

    return res.status(200).json({ data, total, page, limit });
}

export async function getAnalytics(req: Request, res: Response) {
    const [totalFeedbacks, byCategory, recentFeedback] = await Promise.all([
        prisma.feedback.count(),
        prisma.feedback.groupBy({
            by: ["category"],
            _count: { _all: true },
        }),
        prisma.feedback.findMany({
            orderBy: { createdAt: "desc" },
            take: 5,
        }),
    ]);
    const distribution = byCategory.map((row) => ({
        category: row.category,
        count: row._count._all,
    }));
    return res
        .status(200)
        .json({ totalFeedbacks, byCategory, recentFeedback, distribution });
}
