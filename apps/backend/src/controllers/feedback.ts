import { Request, Response } from "express";
import { prisma } from "../prisma";
import { feedbackSchema } from "../schemas/feedback";
import { feedbackQuerySchema } from "../schemas/feedback";
import { Prisma } from "@prisma/client";

export async function createFeedback(req: Request, res: Response) {
    const parsed = feedbackSchema.safeParse(req.body);

    if (!parsed.success) {
        return res.status(400).json({
            error: "Validation failed",
            details: parsed.error.issues,
        });
    }

    const feedback = await prisma.feedback.create({
        data: parsed.data,
    });

    return res.status(201).json(feedback);
}

export async function getFeedback(req: Request, res: Response) {
    const parsedQuery = feedbackQuerySchema.safeParse(req.query);
    // throw new Error("fkdjsnfdksjbked");
    // console.log({ parsedQuery: parsedQuery.data });
    if (!parsedQuery.success) {
        return res.status(400).json({
            error: "Validation failed",
            details: parsedQuery.error.issues,
        });
    }
    const { category, q, page, limit } = parsedQuery.data;

    const where: Prisma.FeedbackWhereInput = {};
    if (category) where.category = category;
    if (q) where.comment = { contains: q, mode: "insensitive" };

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
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [
        totalFeedbacks,
        byCategory,
        recentFeedback,
        thisWeek,
        ratingAgg,
        reviewed,
    ] = await Promise.all([
        prisma.feedback.count(),
        prisma.feedback.groupBy({ by: ["category"], _count: { _all: true } }),
        prisma.feedback.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
        prisma.feedback.count({ where: { createdAt: { gte: weekAgo } } }),
        prisma.feedback.aggregate({ _avg: { rating: true } }),
        prisma.feedback.count({ where: { status: "REVIEWED" } }),
    ]);

    const distribution = byCategory.map((row) => ({
        category: row.category,
        count: row._count._all,
    }));

    return res.status(200).json({
        totalFeedbacks,
        thisWeek,
        avgRating: ratingAgg._avg.rating, // number | null
        reviewed,
        distribution,
        recentFeedback,
    });
}
