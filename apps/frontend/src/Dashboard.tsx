import { useEffect, useState } from "react";

type Distribution = { category: string; count: number };
type Feedback = {
    id: string;
    category: string;
    comment: string;
    email: string | null;
    rating: number | null;
    createdAt: string;
};
type Summary = {
    totalFeedbacks: number;
    distribution: Distribution[];
    recentFeedback: Feedback[];
};

export default function Dashboard() {
    const [summary, setSummary] = useState<Summary | null>(null);
    const [status, setStatus] = useState<"loading" | "error" | "success">(
        "loading",
    );

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(
                    `${import.meta.env.VITE_API_URL}/api/analytics/summary`,
                );
                if (!res.ok) throw new Error("Request failed");
                const data = await res.json();
                setSummary(data);
                setStatus("success");
            } catch {
                setStatus("error");
            }
        }
        load();
    }, []);

    if (status === "loading") return <div className="p-8">Loading…</div>;
    if (status === "error" || !summary)
        return (
            <div className="p-8 text-red-600">Failed to load dashboard.</div>
        );

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
                Admin Dashboard
            </h1>

            {/* Total count card */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6 w-48">
                <p className="text-sm text-gray-500">Total Feedback</p>
                <p className="text-3xl font-bold text-purple-600">
                    {summary.totalFeedbacks}
                </p>
            </div>

            {/* Category distribution */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <h2 className="text-lg font-semibold mb-4">
                    Category Distribution
                </h2>
                <div className="space-y-2">
                    {summary.distribution.map((d) => (
                        <div
                            key={d.category}
                            className="flex items-center gap-3"
                        >
                            <span className="w-40 text-sm text-gray-700">
                                {d.category}
                            </span>
                            <div className="flex-1 bg-gray-200 rounded h-4">
                                <div
                                    className="bg-purple-500 h-4 rounded"
                                    style={{
                                        width: `${(d.count / summary.totalFeedbacks) * 100}%`,
                                    }}
                                />
                            </div>
                            <span className="w-8 text-sm text-gray-600">
                                {d.count}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent submissions */}
            <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-lg font-semibold mb-4">
                    Recent Submissions
                </h2>
                <div className="space-y-3">
                    {summary.recentFeedback.map((f) => (
                        <div
                            key={f.id}
                            className="border-b border-gray-100 pb-2"
                        >
                            <div className="flex justify-between">
                                <span className="text-xs font-medium text-purple-600">
                                    {f.category}
                                </span>
                                <span className="text-xs text-gray-400">
                                    {new Date(f.createdAt).toLocaleString()}
                                </span>
                            </div>
                            <p className="text-sm text-gray-800">{f.comment}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
