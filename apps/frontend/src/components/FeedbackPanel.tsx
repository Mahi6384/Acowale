import { useEffect, useState } from "react";
import { apiGet } from "../lib/api";
import type { FeedbackListResponse } from "../lib/types";
import Card from "./Card";
import FeedbackRow from "./FeedbackRow";

export default function FeedbackPanel({
    category,
    q,
}: {
    category: string;
    q: string;
}) {
    const [showAll, setShowAll] = useState(false);
    const [page, setPage] = useState(1);
    const [res, setRes] = useState<FeedbackListResponse | null>(null);
    const [loading, setLoading] = useState(false);

    const limit = showAll ? 10 : 5;

    // reset to page 1 whenever the filters or view mode change
    useEffect(() => {
        setPage(1);
    }, [category, q, showAll]);

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(async () => {
            const params = new URLSearchParams();
            if (category) params.set("category", category);
            if (q) params.set("q", q);
            params.set("page", String(page));
            params.set("limit", String(limit));
            try {
                setRes(
                    await apiGet<FeedbackListResponse>(
                        `/api/feedback?${params.toString()}`,
                    ),
                );
            } catch {
                setRes(null);
            } finally {
                setLoading(false);
            }
        }, 300);
        return () => clearTimeout(timer);
    }, [category, q, page, limit]);

    const total = res?.total ?? 0;
    const items = res?.data ?? [];
    const totalPages = Math.max(1, Math.ceil(total / limit));

    return (
        <Card>
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-ink">
                    {showAll ? "All feedback" : "Recent submissions"}
                </h2>
                <button
                    onClick={() => setShowAll((v) => !v)}
                    className="text-sm font-medium text-brand hover:underline"
                >
                    {showAll ? "Show recent" : "View all →"}
                </button>
            </div>

            {loading ? (
                <p className="py-4 text-sm text-muted">Loading…</p>
            ) : items.length === 0 ? (
                <p className="py-4 text-sm text-muted">No feedback found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="text-[11px] uppercase tracking-wider text-muted">
                                <th className="pb-2 font-medium">From</th>
                                <th className="pb-2 font-medium">Category</th>
                                <th className="pb-2 font-medium">Feedback</th>
                                <th className="pb-2 font-medium">Date</th>
                                <th className="pb-2 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((f) => (
                                <FeedbackRow key={f.id} feedback={f} />
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showAll && (
                <div className="mt-4 flex items-center justify-between text-sm">
                    <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page <= 1}
                        className="rounded-lg border border-line px-3 py-1 disabled:opacity-40"
                    >
                        Prev
                    </button>
                    <span className="text-muted">
                        Page {page} of {totalPages} · {total} total
                    </span>
                    <button
                        onClick={() =>
                            setPage((p) => Math.min(totalPages, p + 1))
                        }
                        disabled={page >= totalPages}
                        className="rounded-lg border border-line px-3 py-1 disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>
            )}
        </Card>
    );
}
