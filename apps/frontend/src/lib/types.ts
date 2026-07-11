export type Category =
    | "BUG"
    | "FEATURE_REQUEST"
    | "GENERAL"
    | "COMPLAINT"
    | "PRAISE";

export type Feedback = {
    id: string;
    category: Category;
    comment: string;
    email: string | null;
    rating: number | null;
    status: string;
    createdAt: string;
};

export type Distribution = { category: Category; count: number };

export type FeedbackListResponse = {
    data: Feedback[];
    total: number;
    page: number;
    limit: number;
};

// shared reference data — the category list + human-friendly labels
export const CATEGORIES: Category[] = [
    "BUG",
    "FEATURE_REQUEST",
    "GENERAL",
    "COMPLAINT",
    "PRAISE",
];

export const CATEGORY_LABELS: Record<Category, string> = {
    BUG: "Bug",
    FEATURE_REQUEST: "Feature Request",
    GENERAL: "General",
    COMPLAINT: "Complaint",
    PRAISE: "Praise",
};
export type Summary = {
    totalFeedbacks: number;
    thisWeek: number;
    avgRating: number | null;
    reviewed: number;
    distribution: Distribution[];
    recentFeedback: Feedback[];
};

export const CATEGORY_COLORS: Record<Category, string> = {
    BUG: "bg-rose-100 text-rose-700",
    FEATURE_REQUEST: "bg-violet-100 text-violet-700",
    GENERAL: "bg-gray-100 text-gray-700",
    COMPLAINT: "bg-amber-100 text-amber-700",
    PRAISE: "bg-emerald-100 text-emerald-700",
};

export const STATUS_META: Record<string, { label: string; dot: string }> = {
    NEW: { label: "Open", dot: "bg-amber-500" },
    REVIEWED: { label: "Reviewed", dot: "bg-emerald-500" },
};
