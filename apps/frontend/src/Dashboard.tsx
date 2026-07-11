import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { apiGet } from "./lib/api";
import type { Summary } from "./lib/types";
import { CATEGORIES, CATEGORY_LABELS } from "./lib/types";
import { FiChevronDown } from "react-icons/fi";
import Card from "./components/Card";
import Sidebar from "./components/Sidebar";
import FeedbackPanel from "./components/FeedbackPanel";

export default function Dashboard() {
    const [summary, setSummary] = useState<Summary | null>(null);
    const [status, setStatus] = useState<"loading" | "error" | "success">(
        "loading",
    );
    const [category, setCategory] = useState("");
    const [q, setQ] = useState("");

    useEffect(() => {
        apiGet<Summary>("/api/analytics/summary")
            .then((data) => {
                setSummary(data);
                setStatus("success");
            })
            .catch(() => setStatus("error"));
    }, []);

    const control =
        "rounded-lg border border-line bg-surface px-3 py-2 text-sm";

    const header = (
        <div className="mb-6 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
            <div>
                <p className="mb-2 text-[11px] uppercase tracking-widest text-muted">
                    Admin Dashboard · Analytics
                </p>
                <h1 className="text-2xl font-semibold text-ink">
                    Feedback overview
                </h1>
                <p className="text-sm text-muted">
                    Real-time summary of customer feedback
                </p>
            </div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                <input
                    type="text"
                    placeholder="Search feedback…"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    className={`${control} w-full sm:w-52`}
                />
                <div className="relative w-full sm:w-auto">
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className={`${control} w-full appearance-none pr-9 sm:w-auto`}
                    >
                        <option value="">All categories</option>
                        {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                                {CATEGORY_LABELS[c]}
                            </option>
                        ))}
                    </select>
                    <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
                </div>
            </div>
        </div>
    );

    if (status === "loading")
        return (
            <Shell>
                {header}
                <p className="text-muted">Loading…</p>
            </Shell>
        );
    if (status === "error" || !summary)
        return (
            <Shell>
                {header}
                <p className="text-red-600">Failed to load dashboard.</p>
            </Shell>
        );

    const stats = [
        { label: "Total feedback", value: summary.totalFeedbacks },
        { label: "This week", value: summary.thisWeek },
        {
            label: "Avg rating",
            value: summary.avgRating ? summary.avgRating.toFixed(1) : "—",
        },
        { label: "Reviewed", value: summary.reviewed, highlight: true },
    ];

    return (
        <Shell>
            {header}

            <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {stats.map((s) => (
                    <div
                        key={s.label}
                        className={`rounded-xl border p-5 ${s.highlight ? "border-brand bg-brand text-white" : "border-line bg-surface"}`}
                    >
                        <p
                            className={`text-sm ${s.highlight ? "text-white/80" : "text-muted"}`}
                        >
                            {s.label}
                        </p>
                        <p className="mt-1 text-3xl font-bold">{s.value}</p>
                    </div>
                ))}
            </div>

            <Card className="mb-6">
                <h2 className="mb-4 text-sm font-semibold text-ink">
                    Category distribution
                </h2>
                <div className="space-y-3">
                    {summary.distribution.map((d) => {
                        const pct = summary.totalFeedbacks
                            ? Math.round(
                                  (d.count / summary.totalFeedbacks) * 100,
                              )
                            : 0;
                        return (
                            <div key={d.category}>
                                <div className="mb-1 flex justify-between text-sm">
                                    <span className="text-ink">
                                        {CATEGORY_LABELS[d.category]}
                                    </span>
                                    <span className="text-muted">{pct}%</span>
                                </div>
                                <div className="h-2 rounded-full bg-line">
                                    <div
                                        className="h-2 rounded-full bg-brand"
                                        style={{ width: `${pct}%` }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Card>

            <div id="feedback">
                <FeedbackPanel category={category} q={q} />
            </div>
        </Shell>
    );
}

function Shell({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col bg-canvas text-ink md:flex-row">
            <Sidebar />
            <main className="w-full max-w-6xl flex-1 p-4 md:p-8">{children}</main>
        </div>
    );
}
