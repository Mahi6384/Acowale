import { useState } from "react";

const CATEGORIES = ["BUG", "FEATURE_REQUEST", "GENERAL", "COMPLAINT", "PRAISE"];

type Status = "idle" | "loading" | "success" | "error";

export default function FeedbackForm() {
    const [category, setCategory] = useState("GENERAL");
    const [comment, setComment] = useState("");
    const [email, setEmail] = useState("");
    const [rating, setRating] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        // client-side validation mirroring the server's zod rules
        if (comment.trim().length === 0) {
            setError("Comment is required");
            return;
        }

        // build body conditionally — omit empty optional fields
        const body: Record<string, unknown> = { category, comment };
        if (email.trim()) body.email = email.trim();
        if (rating) body.rating = Number(rating);

        setStatus("loading");
        try {
            const res = await fetch(
                `${import.meta.env.VITE_API_URL}/api/feedback`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(body),
                },
            );
            if (!res.ok) throw new Error("Request failed");

            setStatus("success");
            setComment("");
            setEmail("");
            setRating("");
            setCategory("GENERAL");
        } catch {
            setStatus("error");
            setError("Something went wrong. Please try again.");
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white rounded-xl shadow-md p-6 space-y-4"
            >
                <h1 className="text-2xl font-bold text-gray-800">
                    Share your feedback
                </h1>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Category
                    </label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full border border-gray-300 rounded-md p-2"
                    >
                        {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Comment
                    </label>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        maxLength={1000}
                        rows={4}
                        className="w-full border border-gray-300 rounded-md p-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email <span className="text-gray-400">(optional)</span>
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border border-gray-300 rounded-md p-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Rating <span className="text-gray-400">(optional)</span>
                    </label>
                    <select
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                        className="w-full border border-gray-300 rounded-md p-2"
                    >
                        <option value="">No rating</option>
                        {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n}>
                                {n}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full bg-purple-600 text-white font-medium rounded-md p-2 hover:bg-purple-700 disabled:opacity-50"
                >
                    {status === "loading" ? "Submitting…" : "Submit"}
                </button>

                {status === "success" && (
                    <p className="text-green-600 text-sm">
                        Thanks for your feedback!
                    </p>
                )}
                {error && <p className="text-red-600 text-sm">{error}</p>}
            </form>
        </div>
    );
}
